"use client"

import React from "react"
import { Navigate } from "react-router-dom"
import { isLoggedIn, isAdmin } from "../services/auth"
import Loader from "./Loader/Loader"

// Protected route for authenticated users
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  // Add a small delay to ensure auth state is loaded
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Loader />
  }

  const authenticated = isLoggedIn()
  const adminUser = isAdmin()

  if (!authenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" />
  }

  if (requireAdmin && !adminUser) {
    // Redirect to home if admin access is required but user is not admin
    return <Navigate to="/" />
  }

  return children
}

export default ProtectedRoute;

