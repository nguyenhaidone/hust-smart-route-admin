"use client"

import type { Route } from "@/lib/api-services"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Clock, Gauge, Package } from "lucide-react"

interface RouteDetailsModalProps {
  route: Route
  driverName: string
  isOpen: boolean
  onClose: () => void
}

export function RouteDetailsModal({ route, driverName, isOpen, onClose }: RouteDetailsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Chi tiết lộ trình #{route.routeId}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Route Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Gauge className="text-primary" size={20} />
                  <div>
                    <p className="text-xs text-muted-foreground">Khoảng cách</p>
                    <p className="text-lg font-semibold text-foreground">{route.totalDistance.toFixed(1)} km</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Clock className="text-primary" size={20} />
                  <div>
                    <p className="text-xs text-muted-foreground">Thời gian</p>
                    <p className="text-lg font-semibold text-foreground">{route.totalTime} phút</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Package className="text-primary" size={20} />
                  <div>
                    <p className="text-xs text-muted-foreground">Số đơn hàng</p>
                    <p className="text-lg font-semibold text-foreground">{route.optimizedRoute.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div>
                  <p className="text-xs text-muted-foreground">Tài xế</p>
                  <p className="text-lg font-semibold text-foreground">{driverName}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Optimized Route Steps */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Lộ trình tối ưu</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {route.optimizedRoute.map((step, index) => (
                  <div key={index} className="flex gap-4 pb-3 border-b border-border last:border-0">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                        {step.sequence}
                      </div>
                      {index < route.optimizedRoute.length - 1 && <div className="w-0.5 h-8 bg-border mt-2"></div>}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="font-medium text-foreground">{step.orderId}</p>
                      <div className="flex items-start gap-2 mt-1">
                        <MapPin size={16} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-muted-foreground">{step.address}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Tọa độ: {step.latitude.toFixed(4)}, {step.longitude.toFixed(4)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Route Message */}
          {route.message && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Thông báo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground">{route.message}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
