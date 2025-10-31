import axios, { AxiosError } from "axios"

export interface Order {
  id: number
  orderId: string
  customerName: string
  mobilePhone: string
  orderAmount: number
  addressInput: string
  longitudeInput: number
  latitudeInput: number
  addressOutput: string
  status: "CREATED" | "SCHEDULER" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"
  updatedBy: string
  createdAt: string
  updatedAt: string
}

export interface Driver {
  id: number
  name: string
  birthYear: number
  hometown: string
  phone: string
  address: string
  licensePlate: string
  vehicleType: string
  username: string
  status: "ACTIVE" | "INACTIVE" | "SCHEDULER"
}

export interface Route {
  routeId: number
  idDriver: number
  status: string
  totalDistance: number
  totalTime: number
  isValid: boolean
  message: string
  optimizedRoute: RouteStep[]
}

export interface RouteStep {
  orderId: string
  sequence: number
  address: string
  latitude: number
  longitude: number
}

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080").replace(/\/$/, "")
const ORDERS_PATH = process.env.NEXT_PUBLIC_ORDERS_PATH || "/api/v1.0/orders"
const DRIVERS_PATH = process.env.NEXT_PUBLIC_DRIVERS_PATH || "/api/users"
const ROUTES_PATH = process.env.NEXT_PUBLIC_ROUTES_PATH || "/api/router"

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
  },
  withCredentials: true,
})

apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token")
      if (token) {
        const tokenType = localStorage.getItem("auth_token_type") || "Bearer"
        // Ensure header always includes token, even if tokenType missing
        config.headers = config.headers ?? {}
        config.headers.Authorization = `${tokenType} ${token}`.trim()
      }
    }
    return config
  },
  (error) => Promise.reject(error),
)

function formatAxiosError(error: unknown, fallbackMessage: string): Error {
  if (isAxiosError(error)) {
    const status = error.response?.status
    const statusText = error.response?.statusText
    const responseData = error.response?.data as { message?: string } | undefined
    const message = responseData?.message
    const composed = message || statusText || error.message || fallbackMessage
    return new Error(`Request failed${status ? ` (${status})` : ""}: ${composed}`)
  }
  return error instanceof Error ? error : new Error(fallbackMessage)
}

function isAxiosError(error: unknown): error is AxiosError {
  return axios.isAxiosError(error)
}

function isNotFound(error: unknown): boolean {
  return isAxiosError(error) && error.response?.status === 404
}

export const orderService = {
  getAllOrders: async (status?: string): Promise<Order[]> => {
    try {
      const response = await apiClient.get<Order[]>(ORDERS_PATH, {
        params: status ? { status } : undefined,
      })
      return response.data
    } catch (error) {
      throw formatAxiosError(error, "Failed to fetch orders")
    }
  },

  getOrderById: async (id: number): Promise<Order | null> => {
    try {
      const response = await apiClient.get<Order>(`${ORDERS_PATH}/${id}`)
      return response.data
    } catch (error) {
      console.log()
      if (isNotFound(error)) {
        return null
      }
      throw formatAxiosError(error, `Failed to fetch order ${id}`)
    }
  },

  createOrder: async (order: Omit<Order, "id" | "createdAt" | "updatedAt">): Promise<Order> => {
    try {
      const response = await apiClient.post<Order>(ORDERS_PATH, order)
      return response.data
    } catch (error) {
      throw formatAxiosError(error, "Failed to create order")
    }
  },

  updateOrderStatus: async (orderId: number, newStatus: Order["status"]): Promise<Order | null> => {
    try {
      const response = await apiClient.patch<Order>(`${ORDERS_PATH}/${orderId}`, { status: newStatus })
      return response.data
    } catch (error) {
      if (isNotFound(error)) {
        return null
      }
      throw formatAxiosError(error, `Failed to update order ${orderId}`)
    }
  },

  deleteOrder: async (id: number): Promise<boolean> => {
    try {
      await apiClient.delete(`${ORDERS_PATH}/${id}`)
      return true
    } catch (error) {
      if (isNotFound(error)) {
        return false
      }
      throw formatAxiosError(error, `Failed to delete order ${id}`)
    }
  },
}

export const driverService = {
  getAllDrivers: async (): Promise<Driver[]> => {
    try {
      const response = await apiClient.get<Driver[]>(DRIVERS_PATH)
      return response.data
    } catch (error) {
      throw formatAxiosError(error, "Failed to fetch drivers")
    }
  },

  getDriverById: async (id: number): Promise<Driver | null> => {
    try {
      const response = await apiClient.get<Driver>(`${DRIVERS_PATH}/${id}`)
      return response.data
    } catch (error) {
      if (isNotFound(error)) {
        return null
      }
      throw formatAxiosError(error, `Failed to fetch driver ${id}`)
    }
  },

  createDriver: async (driver: Omit<Driver, "id">): Promise<Driver> => {
    try {
      const response = await apiClient.post<Driver>(DRIVERS_PATH, driver)
      return response.data
    } catch (error) {
      throw formatAxiosError(error, "Failed to create driver")
    }
  },

  updateDriver: async (id: number, driver: Partial<Driver>): Promise<Driver | null> => {
    try {
      const response = await apiClient.patch<Driver>(`${DRIVERS_PATH}/${id}`, driver)
      return response.data
    } catch (error) {
      if (isNotFound(error)) {
        return null
      }
      throw formatAxiosError(error, `Failed to update driver ${id}`)
    }
  },

  deleteDriver: async (id: number): Promise<boolean> => {
    try {
      await apiClient.delete(`${DRIVERS_PATH}/${id}`)
      return true
    } catch (error) {
      if (isNotFound(error)) {
        return false
      }
      throw formatAxiosError(error, `Failed to delete driver ${id}`)
    }
  },

  getDriversByStatus: async (status: "ACTIVE" | "INACTIVE"): Promise<Driver[]> => {
    try {
      const response = await apiClient.get<Driver[]>(DRIVERS_PATH, {
        params: { status },
      })
      return response.data
    } catch (error) {
      throw formatAxiosError(error, "Failed to fetch drivers by status")
    }
  },
}

export const routeService = {
  getAllRoutes: async (): Promise<Route[]> => {
    try {
      const response = await apiClient.get<Route[]>(ROUTES_PATH)
      return response.data
    } catch (error) {
      throw formatAxiosError(error, "Failed to fetch routes")
    }
  },

  getRouteById: async (routeId: number): Promise<Route | null> => {
    try {
      const response = await apiClient.get<Route>(`${ROUTES_PATH}/${routeId}`)
      return response.data
    } catch (error) {
      if (isNotFound(error)) {
        return null
      }
      throw formatAxiosError(error, `Failed to fetch route ${routeId}`)
    }
  },

  updateRouteStatus: async (routeId: number, newStatus: string): Promise<Route | null> => {
    try {
      const response = await apiClient.patch<Route>(`${ROUTES_PATH}/${routeId}`, { status: newStatus })
      return response.data
    } catch (error) {
      if (isNotFound(error)) {
        return null
      }
      throw formatAxiosError(error, `Failed to update route ${routeId}`)
    }
  },
}
