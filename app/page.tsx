"use client"

import { useEffect, useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { orderService, driverService, routeService, type Order, type Driver, type Route } from "@/lib/api-services"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Package, MapPin, Users, TrendingUp } from "lucide-react"

function DashboardContent() {
  const [orders, setOrders] = useState<Order[]>([])
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [routes, setRoutes] = useState<Route[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [ordersData, driversData, routesData] = await Promise.all([
          orderService.getAllOrders(),
          driverService.getAllDrivers(),
          routeService.getAllRoutes(),
        ])
        setOrders(ordersData)
        setDrivers(driversData)
        setRoutes(routesData)
      } catch (error) {
        console.error("Error loading data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Calculate statistics
  const totalOrders = orders.length
  const completedOrders = orders.filter((o) => o.status === "COMPLETED").length
  const totalRoutes = routes.length
  const activeDrivers = drivers.filter((d) => d.status === "ACTIVE").length
  const successRate = totalOrders > 0 ? Math.round((completedOrders / totalOrders) * 100) : 0

  // Chart data - Orders by status
  const ordersByStatus = [
    { name: "Tạo mới", value: orders.filter((o) => o.status === "CREATED").length, fill: "#3b82f6" },
    { name: "Gán tài xế", value: orders.filter((o) => o.status === "SCHEDULER").length, fill: "#f59e0b" },
    { name: "Đang giao", value: orders.filter((o) => o.status === "IN_PROGRESS").length, fill: "#8b5cf6" },
    { name: "Hoàn thành", value: orders.filter((o) => o.status === "COMPLETED").length, fill: "#10b981" },
    { name: "Hủy", value: orders.filter((o) => o.status === "CANCELLED").length, fill: "#ef4444" },
  ]

  // Chart data - Daily delivery trend
  const dailyTrend = [
    { date: "T2", delivered: 12, pending: 5 },
    { date: "T3", delivered: 15, pending: 8 },
    { date: "T4", delivered: 18, pending: 6 },
    { date: "T5", delivered: 14, pending: 9 },
    { date: "T6", delivered: 20, pending: 4 },
    { date: "T7", delivered: 16, pending: 7 },
    {
      date: "CN",
      delivered: completedOrders,
      pending: orders.filter((o) => o.status !== "COMPLETED" && o.status !== "CANCELLED").length,
    },
  ]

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
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Tổng quan hệ thống quản lý logistics</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              label="Tổng đơn hàng"
              value={totalOrders}
              icon={<Package size={24} />}
              trend={{ value: 12, isPositive: true }}
            />
            <StatCard
              label="Đơn hoàn thành"
              value={completedOrders}
              icon={<TrendingUp size={24} />}
              trend={{ value: 8, isPositive: true }}
            />
            <StatCard
              label="Tổng lộ trình"
              value={totalRoutes}
              icon={<MapPin size={24} />}
              trend={{ value: 5, isPositive: true }}
            />
            <StatCard
              label="Tài xế hoạt động"
              value={activeDrivers}
              icon={<Users size={24} />}
              trend={{ value: 2, isPositive: false }}
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Orders by Status */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Đơn hàng theo trạng thái</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={ordersByStatus}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {ordersByStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Daily Delivery Trend */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Xu hướng giao hàng hàng ngày</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="delivered" fill="#10b981" name="Giao thành công" />
                  <Bar dataKey="pending" fill="#f59e0b" name="Đang xử lý" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Success Rate Chart */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Tỷ lệ thành công</h2>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">{successRate}%</div>
                <p className="text-muted-foreground">
                  {completedOrders} / {totalOrders} đơn hàng hoàn thành
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function Dashboard() {
  return (
    <ProtectedRoute requiredRole="ADMIN">
      <DashboardContent />
    </ProtectedRoute>
  )
}
