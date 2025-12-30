"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useEffect, useState } from "react"

export function Navbar() {
  const router = useRouter()
  const [user, setUser] = useState<{ name: string; role: string } | null>(null)

  useEffect(() => {
    async function getUser() {
      const res = await fetch("/api/user/profile")
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
      }
    }
    getUser()
  }, [])

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" })
    toast.success("Logged out")
    router.push("/login")
    router.refresh()
  }

  return (
    <nav className="border-b bg-background px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <Link href="/dashboard" className="font-bold text-xl tracking-tight">
          UMS
        </Link>
        <div className="hidden md:flex gap-4 text-sm font-medium">
          <Link href="/dashboard/profile" className="hover:text-primary transition-colors">
            Profile
          </Link>
          {user?.role === "admin" && (
            <Link href="/dashboard/admin" className="hover:text-primary transition-colors">
              Admin
            </Link>
          )}
        </div>
      </div>
      <div className="flex items-center gap-4">
        {user && (
          <div className="text-sm text-right hidden sm:block">
            <p className="font-medium">{user.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
          </div>
        )}
        <Button variant="outline" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </nav>
  )
}
