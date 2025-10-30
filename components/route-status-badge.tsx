import { Badge } from "@/components/ui/badge"

interface RouteStatusBadgeProps {
  status: string
}

export function RouteStatusBadge({ status }: RouteStatusBadgeProps) {
  const statusConfig: Record<
    string,
    {
      label: string
      className: string
    }
  > = {
    PENDING: {
      label: "Chờ xử lý",
      className: "bg-gray-100 text-gray-800 hover:bg-gray-100",
    },
    IN_PROGRESS: {
      label: "Đang thực hiện",
      className: "bg-blue-100 text-blue-800 hover:bg-blue-100",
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

  const config = statusConfig[status] || statusConfig.PENDING

  return <Badge className={config.className}>{config.label}</Badge>
}
