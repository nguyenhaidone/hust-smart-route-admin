"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X } from "lucide-react"

interface OrdersFiltersProps {
  selectedStatus: string | null
  onStatusChange: (status: string | null) => void
  searchTerm: string
  onSearchChange: (term: string) => void
}

export function OrdersFilters({ selectedStatus, onStatusChange, searchTerm, onSearchChange }: OrdersFiltersProps) {
  const statuses = [
    { value: "CREATED", label: "Tạo mới" },
    { value: "ASSIGNED", label: "Gán tài xế" },
    { value: "IN_PROGRESS", label: "Đang giao" },
    { value: "COMPLETED", label: "Hoàn thành" },
    { value: "CANCELLED", label: "Hủy" },
  ]

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <Input
            placeholder="Tìm kiếm theo mã đơn, tên khách hàng hoặc số điện thoại..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Status Filter */}
        <div className="w-full md:w-48">
          <Select
            value={selectedStatus || "ALL"}
            onValueChange={(value) => onStatusChange(value === "ALL" ? null : value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Lọc theo trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Tất cả trạng thái</SelectItem>
              {statuses.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Clear Filters Button */}
        {(selectedStatus || searchTerm) && (
          <Button
            variant="outline"
            onClick={() => {
              onStatusChange(null)
              onSearchChange("")
            }}
            className="gap-2"
          >
            <X size={16} />
            Xóa bộ lọc
          </Button>
        )}
      </div>
    </div>
  )
}
