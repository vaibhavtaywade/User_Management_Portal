import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import connectDB from "@/lib/db"
import User from "@/models/User"
import { cookies } from "next/headers"
import jwt from "jsonwebtoken"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const JWT_SECRET = process.env.JWT_SECRET || "default_secret"

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth_token")?.value

  let user = null
  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
      await connectDB()
      user = await User.findById(decoded.userId)
    } catch (e) {
      console.error("[v0] Auth verification failed in dashboard", e)
    }
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Dashboard" text={`Welcome back, ${user?.name || "User"}!`} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>View and edit your personal information.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/dashboard/profile">Go to Profile</Link>
            </Button>
          </CardContent>
        </Card>
        {user?.role === "admin" && (
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Manage user accounts and permissions.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/dashboard/admin">Manage Users</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardShell>
  )
}
