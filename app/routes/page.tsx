"use client"

import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ProtectedRoute } from "@/components/protected-route"
import { routeService, driverService, type Route, type Driver } from "@/lib/api-services"
import { RoutesTable } from "@/components/routes-table"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

function RoutesContent() {
  const [routes, setRoutes] = useState<Route[]>([])
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [routesData, driversData] = await Promise.all([
          routeService.getAllRoutes(),
          driverService.getAllDrivers(),
        ])
        setRoutes(routesData)
        setDrivers(driversData)
      } catch (error) {
        console.error("Error loading data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const handleStatusChange = async (routeId: number, newStatus: string) => {
    try {
      const updated = await routeService.updateRouteStatus(routeId, newStatus)
      if (updated) {
        setRoutes(routes.map((r) => (r.routeId === routeId ? updated : r)))
      }
    } catch (error) {
      console.error("Error updating route status:", error)
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Đang tải dữ liệu...</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Quản lý lộ trình</h1>
              <p className="text-muted-foreground mt-2">Tổng cộng {routes.length} lộ trình</p>
            </div>
            <Button className="gap-2">
              <Plus size={20} />
              Tạo lộ trình mới
            </Button>
          </div>

          {/* Table */}
          <RoutesTable routes={routes} drivers={drivers} onStatusChange={handleStatusChange} />
        </div>
      </main>
    </div>
  )
}

export default function RoutesPage() {
  return (
    <ProtectedRoute requiredRole="ADMIN">
      <RoutesContent />
    </ProtectedRoute>
  )
}
