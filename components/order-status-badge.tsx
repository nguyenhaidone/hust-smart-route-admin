import type { Order } from "@/lib/api-services"
import { Badge } from "@/components/ui/badge"

interface OrderStatusBadgeProps {
  status: Order["status"]
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const statusConfig: Record<
    Order["status"],
    {
      label: string
      className: string
    }
  > = {
    CREATED: {
      label: "Tạo mới",
      className: "bg-blue-100 text-blue-800 hover:bg-blue-100",
    },
    SCHEDULER: {
      label: "Gán tài xế",
      className: "bg-amber-100 text-amber-800 hover:bg-amber-100",
    },
    IN_PROGRESS: {
      label: "Đang giao",
      className: "bg-purple-100 text-purple-800 hover:bg-purple-100",
    },
    COMPLETED: {
      label: "Hoàn thành",
      className: "bg-green-100 text-green-800 hover:bg-green-100",
    },
    CANCELLED: {
      label: "Hủy",
      className: "bg-red-100 text-red-800 hover:bg-red-100",
    },
  }

  const config = statusConfig[status]

  return <Badge className={config.className}>{config.label}</Badge>
}
