// Fake API Services - Mock data based on API specs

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
  status: "CREATED" | "ASSIGNED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"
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
  status: "ACTIVE" | "INACTIVE"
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

// Mock Orders Data
const mockOrders: Order[] = [
  {
    id: 1,
    orderId: "ORD_001",
    customerName: "Nguyễn Văn A",
    mobilePhone: "0901234567",
    orderAmount: 150000,
    addressInput: "123 Lê Lợi, Hà Nội",
    longitudeInput: 105.854444,
    latitudeInput: 21.028511,
    addressOutput: "456 Trần Hưng Đạo, Hà Nội",
    status: "COMPLETED",
    updatedBy: "admin",
    createdAt: "2025-10-27T08:00:00",
    updatedAt: "2025-10-27T14:30:00",
  },
  {
    id: 2,
    orderId: "ORD_002",
    customerName: "Trần Thị B",
    mobilePhone: "0912345678",
    orderAmount: 250000,
    addressInput: "789 Hàng Bông, Hà Nội",
    longitudeInput: 105.851,
    latitudeInput: 21.029,
    addressOutput: "321 Cầu Giấy, Hà Nội",
    status: "IN_PROGRESS",
    updatedBy: "admin",
    createdAt: "2025-10-27T09:15:00",
    updatedAt: "2025-10-27T13:45:00",
  },
  {
    id: 3,
    orderId: "ORD_003",
    customerName: "Phạm Văn C",
    mobilePhone: "0923456789",
    orderAmount: 180000,
    addressInput: "555 Đống Đa, Hà Nội",
    longitudeInput: 105.82,
    latitudeInput: 21.04,
    addressOutput: "888 Thanh Xuân, Hà Nội",
    status: "ASSIGNED",
    updatedBy: "admin",
    createdAt: "2025-10-27T10:30:00",
    updatedAt: "2025-10-27T11:00:00",
  },
  {
    id: 4,
    orderId: "ORD_004",
    customerName: "Lê Thị D",
    mobilePhone: "0934567890",
    orderAmount: 320000,
    addressInput: "999 Hoàng Quốc Việt, Hà Nội",
    longitudeInput: 105.8,
    latitudeInput: 21.05,
    addressOutput: "111 Tây Hồ, Hà Nội",
    status: "CREATED",
    updatedBy: "admin",
    createdAt: "2025-10-27T11:45:00",
    updatedAt: "2025-10-27T11:45:00",
  },
  {
    id: 5,
    orderId: "ORD_005",
    customerName: "Hoàng Văn E",
    mobilePhone: "0945678901",
    orderAmount: 200000,
    addressInput: "222 Phạm Hùng, Hà Nội",
    longitudeInput: 105.79,
    latitudeInput: 21.06,
    addressOutput: "333 Mỹ Đình, Hà Nội",
    status: "COMPLETED",
    updatedBy: "admin",
    createdAt: "2025-10-27T07:00:00",
    updatedAt: "2025-10-27T12:00:00",
  },
  {
    id: 6,
    orderId: "ORD_006",
    customerName: "Vũ Thị F",
    mobilePhone: "0956789012",
    orderAmount: 175000,
    addressInput: "444 Cầu Bây, Hà Nội",
    longitudeInput: 105.81,
    latitudeInput: 21.03,
    addressOutput: "555 Liễu Giai, Hà Nội",
    status: "CANCELLED",
    updatedBy: "admin",
    createdAt: "2025-10-27T06:30:00",
    updatedAt: "2025-10-27T10:15:00",
  },
]

// Mock Drivers Data
const mockDrivers: Driver[] = [
  {
    id: 1,
    name: "Trần Minh Tuấn",
    birthYear: 1990,
    hometown: "Hà Nội",
    phone: "0901111111",
    address: "123 Nguyễn Trãi, Hà Nội",
    licensePlate: "BKS-001",
    vehicleType: "Xe tải",
    username: "tuan.tran",
    status: "ACTIVE",
  },
  {
    id: 2,
    name: "Phạm Quốc Huy",
    birthYear: 1992,
    hometown: "Hải Phòng",
    phone: "0902222222",
    address: "456 Lê Lợi, Hà Nội",
    licensePlate: "BKS-002",
    vehicleType: "Xe tải",
    username: "huy.pham",
    status: "ACTIVE",
  },
  {
    id: 3,
    name: "Nguyễn Văn Sơn",
    birthYear: 1988,
    hometown: "Hà Nam",
    phone: "0903333333",
    address: "789 Trần Hưng Đạo, Hà Nội",
    licensePlate: "BKS-003",
    vehicleType: "Xe tải",
    username: "son.nguyen",
    status: "INACTIVE",
  },
  {
    id: 4,
    name: "Đỗ Thanh Hải",
    birthYear: 1995,
    hometown: "Hà Nội",
    phone: "0904444444",
    address: "321 Cầu Giấy, Hà Nội",
    licensePlate: "BKS-004",
    vehicleType: "Xe tải",
    username: "hai.do",
    status: "ACTIVE",
  },
]

// Mock Routes Data
const mockRoutes: Route[] = [
  {
    routeId: 1,
    idDriver: 1,
    status: "COMPLETED",
    totalDistance: 45.5,
    totalTime: 120,
    isValid: true,
    message: "Route optimized successfully",
    optimizedRoute: [
      { orderId: "ORD_001", sequence: 1, address: "123 Lê Lợi, Hà Nội", latitude: 21.028511, longitude: 105.854444 },
      { orderId: "ORD_002", sequence: 2, address: "789 Hàng Bông, Hà Nội", latitude: 21.029, longitude: 105.851 },
    ],
  },
  {
    routeId: 2,
    idDriver: 2,
    status: "IN_PROGRESS",
    totalDistance: 38.2,
    totalTime: 95,
    isValid: true,
    message: "Route optimized successfully",
    optimizedRoute: [
      { orderId: "ORD_003", sequence: 1, address: "555 Đống Đa, Hà Nội", latitude: 21.04, longitude: 105.82 },
      { orderId: "ORD_004", sequence: 2, address: "999 Hoàng Quốc Việt, Hà Nội", latitude: 21.05, longitude: 105.8 },
    ],
  },
]

// API Service Functions
export const orderService = {
  getAllOrders: async (status?: string): Promise<Order[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300))
    if (status) {
      return mockOrders.filter((order) => order.status === status)
    }
    return mockOrders
  },

  getOrderById: async (id: number): Promise<Order | null> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    return mockOrders.find((order) => order.id === id) || null
  },

  createOrder: async (order: Omit<Order, "id" | "createdAt" | "updatedAt">): Promise<Order> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const newOrder: Order = {
      ...order,
      id: Math.max(...mockOrders.map((o) => o.id), 0) + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    mockOrders.push(newOrder)
    return newOrder
  },

  updateOrderStatus: async (orderId: number, newStatus: Order["status"]): Promise<Order | null> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const order = mockOrders.find((o) => o.id === orderId)
    if (order) {
      order.status = newStatus
      order.updatedAt = new Date().toISOString()
    }
    return order || null
  },

  deleteOrder: async (id: number): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const index = mockOrders.findIndex((order) => order.id === id)
    if (index > -1) {
      mockOrders.splice(index, 1)
      return true
    }
    return false
  },
}

export const driverService = {
  getAllDrivers: async (): Promise<Driver[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return mockDrivers
  },

  getDriverById: async (id: number): Promise<Driver | null> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    return mockDrivers.find((driver) => driver.id === id) || null
  },

  createDriver: async (driver: Omit<Driver, "id">): Promise<Driver> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const newDriver: Driver = {
      ...driver,
      id: Math.max(...mockDrivers.map((d) => d.id), 0) + 1,
    }
    mockDrivers.push(newDriver)
    return newDriver
  },

  updateDriver: async (id: number, driver: Partial<Driver>): Promise<Driver | null> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const existingDriver = mockDrivers.find((d) => d.id === id)
    if (existingDriver) {
      Object.assign(existingDriver, driver)
    }
    return existingDriver || null
  },

  deleteDriver: async (id: number): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const index = mockDrivers.findIndex((driver) => driver.id === id)
    if (index > -1) {
      mockDrivers.splice(index, 1)
      return true
    }
    return false
  },

  getDriversByStatus: async (status: "ACTIVE" | "INACTIVE"): Promise<Driver[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return mockDrivers.filter((driver) => driver.status === status)
  },
}

export const routeService = {
  getAllRoutes: async (): Promise<Route[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return mockRoutes
  },

  getRouteById: async (routeId: number): Promise<Route | null> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    return mockRoutes.find((route) => route.routeId === routeId) || null
  },

  updateRouteStatus: async (routeId: number, newStatus: string): Promise<Route | null> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const route = mockRoutes.find((r) => r.routeId === routeId)
    if (route) {
      route.status = newStatus
    }
    return route || null
  },
}
