"use client"

import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ProtectedRoute } from "@/components/protected-route"
import { driverService, type Driver } from "@/lib/api-services"
import { DriversTable } from "@/components/drivers-table"
import { DriversFilters } from "@/components/drivers-filters"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

function DriversContent() {
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [filteredDrivers, setFilteredDrivers] = useState<Driver[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const loadDrivers = async () => {
      try {
        const data = await driverService.getAllDrivers()
        setDrivers(data)
        setFilteredDrivers(data)
      } catch (error) {
        console.error("Error loading drivers:", error)
      } finally {
        setLoading(false)
      }
    }

    loadDrivers()
  }, [])

  // Apply filters
  useEffect(() => {
    let filtered = drivers

    if (selectedStatus) {
      filtered = filtered.filter((driver) => driver.status === selectedStatus)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (driver) =>
          driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          driver.phone.includes(searchTerm) ||
          driver.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
          driver.username.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredDrivers(filtered)
  }, [drivers, selectedStatus, searchTerm])

  const handleStatusChange = async (driverId: number, newStatus: Driver["status"]) => {
    try {
      const updated = await driverService.updateDriver(driverId, { status: newStatus })
      if (updated) {
        setDrivers(drivers.map((d) => (d.id === driverId ? updated : d)))
      }
    } catch (error) {
      console.error("Error updating driver status:", error)
    }
  }

  const handleDeleteDriver = async (driverId: number) => {
    try {
      const success = await driverService.deleteDriver(driverId)
      if (success) {
        setDrivers(drivers.filter((d) => d.id !== driverId))
      }
    } catch (error) {
      console.error("Error deleting driver:", error)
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
              <h1 className="text-3xl font-bold text-foreground">Quản lý tài xế</h1>
              <p className="text-muted-foreground mt-2">Tổng cộng {filteredDrivers.length} tài xế</p>
            </div>
            <Button className="gap-2">
              <Plus size={20} />
              Thêm tài xế mới
            </Button>
          </div>

          {/* Filters */}
          <DriversFilters
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          {/* Table */}
          <DriversTable drivers={filteredDrivers} onStatusChange={handleStatusChange} onDelete={handleDeleteDriver} />
        </div>
      </main>
    </div>
  )
}

export default function DriversPage() {
  return (
    <ProtectedRoute requiredRole="ADMIN">
      <DriversContent />
    </ProtectedRoute>
  )
}
