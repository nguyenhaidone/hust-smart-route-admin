"use client"

import type { Order } from "@/lib/api-services"
import { OrderStatusBadge } from "./order-status-badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface OrdersTableProps {
  orders: Order[]
  onStatusChange: (orderId: number, newStatus: Order["status"]) => void
  onDelete: (orderId: number) => void
}

export function OrdersTable({ orders, onStatusChange, onDelete }: OrdersTableProps) {
  const statusOptions: Order["status"][] = ["CREATED", "ASSIGNED", "IN_PROGRESS", "COMPLETED", "CANCELLED"]

  if (orders.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <p className="text-muted-foreground">Không có đơn hàng nào</p>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-accent">
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Mã đơn hàng</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Khách hàng</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Điện thoại</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Số tiền</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Trạng thái</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Địa chỉ giao</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-foreground">{order.orderId}</td>
                <td className="px-6 py-4 text-sm text-foreground">{order.customerName}</td>
                <td className="px-6 py-4 text-sm text-foreground">{order.mobilePhone}</td>
                <td className="px-6 py-4 text-sm font-medium text-foreground">
                  {order.orderAmount.toLocaleString("vi-VN")} ₫
                </td>
                <td className="px-6 py-4 text-sm">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="px-6 py-4 text-sm text-foreground max-w-xs truncate">{order.addressOutput}</td>
                <td className="px-6 py-4 text-sm">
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
                          onClick={() => onStatusChange(order.id, status)}
                          className={order.status === status ? "bg-accent" : ""}
                        >
                          Đổi thành {getStatusLabel(status)}
                        </DropdownMenuItem>
                      ))}
                      <DropdownMenuItem
                        onClick={() => onDelete(order.id)}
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

function getStatusLabel(status: Order["status"]): string {
  const labels: Record<Order["status"], string> = {
    CREATED: "Tạo mới",
    ASSIGNED: "Gán tài xế",
    IN_PROGRESS: "Đang giao",
    COMPLETED: "Hoàn thành",
    CANCELLED: "Hủy",
  }
  return labels[status]
}
