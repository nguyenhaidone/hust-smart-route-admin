"use client"

import { useState } from "react"
import type { Route, Driver } from "@/lib/api-services"
import { RouteStatusBadge } from "./route-status-badge"
import { RouteDetailsModal } from "./route-details-modal"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Eye } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface RoutesTableProps {
  routes: Route[]
  drivers: Driver[]
  onStatusChange: (routeId: number, newStatus: string) => void
}

export function RoutesTable({ routes, drivers, onStatusChange }: RoutesTableProps) {
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const getDriverName = (driverId: number): string => {
    const driver = drivers.find((d) => d.id === driverId)
    return driver?.name || "Unknown"
  }

  const statusOptions = ["PENDING", "IN_PROGRESS", "COMPLETED", "CANCELLED"]

  if (routes.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <p className="text-muted-foreground">Không có lộ trình nào</p>
      </div>
    )
  }

  return (
    <>
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-accent">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Mã lộ trình</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Tài xế</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Trạng thái</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Khoảng cách</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Thời gian</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Số đơn hàng</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((route) => (
                <tr key={route.routeId} className="border-b border-border hover:bg-accent/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-foreground">Route #{route.routeId}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{getDriverName(route.idDriver)}</td>
                  <td className="px-6 py-4 text-sm">
                    <RouteStatusBadge status={route.status} />
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground">{route.totalDistance.toFixed(1)} km</td>
                  <td className="px-6 py-4 text-sm text-foreground">{route.totalTime} phút</td>
                  <td className="px-6 py-4 text-sm text-foreground">{route.optimizedRoute.length} đơn</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedRoute(route)
                          setIsModalOpen(true)
                        }}
                      >
                        <Eye size={16} />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {statusOptions.map((status) => (
                            <DropdownMenuItem
                              key={status}
                              onClick={() => onStatusChange(route.routeId, status)}
                              className={route.status === status ? "bg-accent" : ""}
                            >
                              Đổi thành {getStatusLabel(status)}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Route Details Modal */}
      {selectedRoute && (
        <RouteDetailsModal
          route={selectedRoute}
          driverName={getDriverName(selectedRoute.idDriver)}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setSelectedRoute(null)
          }}
        />
      )}
    </>
  )
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    PENDING: "Chờ xử lý",
    IN_PROGRESS: "Đang thực hiện",
    COMPLETED: "Hoàn thành",
    CANCELLED: "Hủy",
  }
  return labels[status] || status
}
