import { NextResponse } from "next/server"
import connectDB from "@/lib/db"
import User from "@/models/User"
import { cookies } from "next/headers"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "default_secret"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("auth_token")?.value

    if (!token) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })

    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    await connectDB()
    const user = await User.findById(decoded.userId, "-password")

    if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 })

    return NextResponse.json({ user })
  } catch (error) {
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("auth_token")?.value

    if (!token) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })

    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string }
    const { name, email } = await req.json()

    await connectDB()

    // Check if email is already taken by another user
    const existingUser = await User.findOne({ email, _id: { $ne: decoded.userId } })
    if (existingUser) {
      return NextResponse.json({ message: "Email already in use" }, { status: 400 })
    }

    const user = await User.findByIdAndUpdate(decoded.userId, { name, email }, { new: true, select: "-password" })

    return NextResponse.json({ message: "Profile updated", user })
  } catch (error) {
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
