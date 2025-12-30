import { NextResponse } from "next/server"
import { jwtVerify } from "jose"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "default_secret")

export default async function proxy(request) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get("auth_token")?.value

  // Protected routes pattern
  const isDashboardRoute = pathname.startsWith("/dashboard")
  const isAdminRoute = pathname.startsWith("/dashboard/admin")
  const isAuthRoute = pathname.startsWith("/login") || pathname.startsWith("/signup")

  if (isDashboardRoute) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url))
    }

    try {
      const { payload } = await jwtVerify(token, JWT_SECRET)

      // Admin only check
      if (isAdminRoute && payload.role !== "admin") {
        return NextResponse.redirect(new URL("/dashboard", request.url))
      }
    } catch (error) {
      // Invalid token
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  // Redirect logged in users away from auth pages
  if (isAuthRoute && token) {
    try {
      await jwtVerify(token, JWT_SECRET)
      return NextResponse.redirect(new URL("/dashboard", request.url))
    } catch (e) {
      // Token invalid, allow login/signup
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/signup"],
}
