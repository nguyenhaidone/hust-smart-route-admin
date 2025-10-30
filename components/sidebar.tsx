"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { LayoutDashboard, Package, MapPin, Users, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  const menuItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/orders", label: "Đơn hàng", icon: Package },
    { href: "/routes", label: "Lộ trình", icon: MapPin },
    { href: "/drivers", label: "Tài xế", icon: Users },
  ]

  const handleLogout = () => {
    logout()
    router.push("/auth/login")
  }

  return (
    <aside className="w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">Logistics</h1>
        <p className="text-xs text-muted-foreground mt-1">Admin Dashboard</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-accent"
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border space-y-3">
        {user ? (
          <>
            <div className="bg-accent rounded-lg p-4">
              <p className="text-sm font-medium text-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground mt-1">{user.email}</p>
              <p className="text-xs text-primary mt-2 font-semibold uppercase">{user.role}</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full justify-start gap-2 bg-transparent"
              size="sm"
            >
              <LogOut size={16} />
              Đăng xuất
            </Button>
          </>
        ) : (
          <Button onClick={() => router.push("/auth/login")} className="w-full" size="sm">
            Đăng nhập
          </Button>
        )}
      </div>
    </aside>
  )
}
