// Auth service for managing user sessions

// Save user session to localStorage
export const saveUserSession = (userData) => {
  localStorage.setItem("user", JSON.stringify(userData))
  localStorage.setItem("isLoggedIn", "true")
}

// Get current user from localStorage
export const getCurrentUser = () => {
  const userJson = localStorage.getItem("user")
  if (!userJson) return null

  try {
    return JSON.parse(userJson)
  } catch (error) {
    console.error("Error parsing user data from localStorage:", error)
    return null
  }
}

// Check if user is logged in
export const isLoggedIn = () => {
  return localStorage.getItem("isLoggedIn") === "true"
}

// Check if current user is admin
export const isAdmin = () => {
  const user = getCurrentUser()
  return user && user.role === "admin"
}

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("user")
  localStorage.removeItem("isLoggedIn")
}

