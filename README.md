# Mini User Management System

A full-stack user management system built with Next.js, MongoDB, and Tailwind CSS.

## Features
- **Authentication**: JWT-based auth with signup, login, and logout.
- **RBAC**: Role-based access control (Admin/User).
- **Admin Dashboard**: Manage users, activate/deactivate accounts.
- **User Profile**: Update profile and change password.
- **Security**: Password hashing (bcrypt) and protected routes.

## Tech Stack
- **Frontend**: Next.js 16 (App Router), Tailwind CSS, shadcn/ui.
- **Backend**: Next.js Server Actions & Route Handlers.
- **Database**: MongoDB (Mongoose).
- **Auth**: Auth.js / JWT.

## Setup Instructions
1. Clone the repository.
2. Install dependencies: `npm install`.
3. Create a `.env` file based on `.env.example`.
4. Run the development server: `npm run dev`.

## Environment Variables
- `MONGODB_URI`: Your MongoDB connection string.
- `JWT_SECRET`: Secret key for JWT signing.
- `AUTH_SECRET`: Secret key for NextAuth.

## API Documentation
### Authentication
- `POST /api/auth/signup`: Create a new user account.
- `POST /api/auth/login`: Authenticate user and set HTTP-only cookie.
- `POST /api/auth/logout`: Clear authentication cookie.

### User
- `GET /api/user/profile`: Get current user's profile info.
- `PATCH /api/user/profile`: Update user's name and email.
- `PATCH /api/user/profile/password`: Change user's password.

### Admin
- `GET /api/admin/users`: List all users (Admin only).
- `PATCH /api/admin/users/[id]/status`: Update user status (Admin only).

## Local Development
1. Clone the repo and install dependencies.
2. Ensure MongoDB is running or use a cloud instance (MongoDB Atlas).
3. Set `MONGODB_URI` and `JWT_SECRET` in `.env`.
4. Run `npm run dev`.
