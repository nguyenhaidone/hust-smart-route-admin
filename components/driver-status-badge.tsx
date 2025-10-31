import type { Driver } from "@/lib/api-services"
import { Badge } from "@/components/ui/badge"

interface DriverStatusBadgeProps {
  status: Driver["status"]
}

export function DriverStatusBadge({ status }: DriverStatusBadgeProps) {
  const statusConfig: Record<
    Driver["status"],
    {
      label: string
      className: string
    }
  > = {
    ACTIVE: {
      label: "Hoạt động",
      className: "bg-green-100 text-green-800 hover:bg-green-100",
    },
    INACTIVE: {
      label: "Không hoạt động",
      className: "bg-gray-100 text-gray-800 hover:bg-gray-100",
    },
    SCHEDULER: {
      label: "Đã được gán lộ trình",
      className: "bg-gray-100 text-gray-800 hover:bg-gray-100",
    },
  }

  const config = statusConfig[status]

  return <Badge className={config.className}>{config.label}</Badge>
}
