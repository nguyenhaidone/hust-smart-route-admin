"use client"

import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ProtectedRoute } from "@/components/protected-route"
import { orderService, type Order } from "@/lib/api-services"
import { OrdersTable } from "@/components/orders-table"
import { OrdersFilters } from "@/components/orders-filters"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

function OrdersContent() {
  const [orders, setOrders] = useState<Order[]>([])
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await orderService.getAllOrders()
        setOrders(data)
        setFilteredOrders(data)
      } catch (error) {
        console.error("Error loading orders:", error)
      } finally {
        setLoading(false)
      }
    }

    loadOrders()
  }, [])

  // Apply filters
  useEffect(() => {
    let filtered = orders

    if (selectedStatus) {
      filtered = filtered.filter((order) => order.status === selectedStatus)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.mobilePhone.includes(searchTerm),
      )
    }

    setFilteredOrders(filtered)
  }, [orders, selectedStatus, searchTerm])

  const handleStatusChange = async (orderId: number, newStatus: Order["status"]) => {
    try {
      const updated = await orderService.updateOrderStatus(orderId, newStatus)
      if (updated) {
        setOrders(orders.map((o) => (o.id === orderId ? updated : o)))
      }
    } catch (error) {
      console.error("Error updating order status:", error)
    }
  }

  const handleDeleteOrder = async (orderId: number) => {
    try {
      const success = await orderService.deleteOrder(orderId)
      if (success) {
        setOrders(orders.filter((o) => o.id !== orderId))
      }
    } catch (error) {
      console.error("Error deleting order:", error)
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
              <h1 className="text-3xl font-bold text-foreground">Quản lý đơn hàng</h1>
              <p className="text-muted-foreground mt-2">Tổng cộng {filteredOrders.length} đơn hàng</p>
            </div>
            <Button className="gap-2">
              <Plus size={20} />
              Tạo đơn hàng mới
            </Button>
          </div>

          {/* Filters */}
          <OrdersFilters
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          {/* Table */}
          <OrdersTable orders={filteredOrders} onStatusChange={handleStatusChange} onDelete={handleDeleteOrder} />
        </div>
      </main>
    </div>
  )
}

export default function OrdersPage() {
  return (
    <ProtectedRoute requiredRole="ADMIN">
      <OrdersContent />
    </ProtectedRoute>
  )
}
