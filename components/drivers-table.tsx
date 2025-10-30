"use client"

import type { Driver } from "@/lib/api-services"
import { DriverStatusBadge } from "./driver-status-badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Trash2, Edit } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface DriversTableProps {
  drivers: Driver[]
  onStatusChange: (driverId: number, newStatus: Driver["status"]) => void
  onDelete: (driverId: number) => void
}

export function DriversTable({ drivers, onStatusChange, onDelete }: DriversTableProps) {
  if (drivers.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <p className="text-muted-foreground">Không có tài xế nào</p>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-accent">
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Tên tài xế</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Tên đăng nhập</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Điện thoại</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Biển số xe</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Loại xe</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Trạng thái</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver) => (
              <tr key={driver.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-foreground">{driver.name}</td>
                <td className="px-6 py-4 text-sm text-foreground">{driver.username}</td>
                <td className="px-6 py-4 text-sm text-foreground">{driver.phone}</td>
                <td className="px-6 py-4 text-sm font-medium text-foreground">{driver.licensePlate}</td>
                <td className="px-6 py-4 text-sm text-foreground">{driver.vehicleType}</td>
                <td className="px-6 py-4 text-sm">
                  <DriverStatusBadge status={driver.status} />
                </td>
                <td className="px-6 py-4 text-sm">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => onStatusChange(driver.id, driver.status === "ACTIVE" ? "INACTIVE" : "ACTIVE")}
                      >
                        <span>{driver.status === "ACTIVE" ? "Vô hiệu hóa" : "Kích hoạt"}</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit size={16} className="mr-2" />
                        Chỉnh sửa
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(driver.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 size={16} className="mr-2" />
                        Xóa
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
