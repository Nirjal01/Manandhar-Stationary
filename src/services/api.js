// API service to fetch data from JSON server

const BASE_URL = "http://localhost:4000"

// Fetch all products
export const fetchProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`)
    if (!response.ok) {
      throw new Error("Failed to fetch products")
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching products:", error)
    throw error
  }
}

// Fetch discount products
export const fetchDiscountProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/discountProducts`)
    if (!response.ok) {
      throw new Error("Failed to fetch discount products")
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching discount products:", error)
    throw error
  }
}

// Fetch slider data
export const fetchSliderData = async () => {
  try {
    const response = await fetch(`${BASE_URL}/sliderData`)
    if (!response.ok) {
      throw new Error("Failed to fetch slider data")
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching slider data:", error)
    throw error
  }
}

// Fetch service data
export const fetchServiceData = async () => {
  try {
    const response = await fetch(`${BASE_URL}/serviceData`)
    if (!response.ok) {
      throw new Error("Failed to fetch service data")
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching service data:", error)
    throw error
  }
}

// Fetch a single product by ID
export const fetchProductById = async (productId) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${productId}`)
    if (!response.ok) {
      throw new Error("Failed to fetch product")
    }
    return await response.json()
  } catch (error) {
    console.error(`Error fetching product with ID ${productId}:`, error)
    throw error
  }
}

// Register a new user
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    })

    if (!response.ok) {
      throw new Error("Failed to register user")
    }

    return await response.json()
  } catch (error) {
    console.error("Error registering user:", error)
    throw error
  }
}

// Check if email already exists
export const checkEmailExists = async (email) => {
  try {
    const response = await fetch(`${BASE_URL}/users?email=${email}`)

    if (response.status === 404) {
      // If the endpoint doesn't exist, no users exist yet
      return false
    }

    if (!response.ok) {
      throw new Error("Failed to check email")
    }

    const users = await response.json()
    return users.length > 0
  } catch (error) {
    console.error("Error checking email:", error)
    // If there's an error, assume the email doesn't exist
    return false
  }
}

// Login user
export const loginUser = async (email, password) => {
  try {
    // In JSON Server, we can use the filter query to find users with matching email
    const response = await fetch(`${BASE_URL}/users?email=${encodeURIComponent(email)}`)

    if (!response.ok) {
      throw new Error("Failed to authenticate")
    }

    const users = await response.json()

    // Check if user exists and password matches
    if (users.length === 0) {
      throw new Error("User not found")
    }

    const user = users[0]

    if (user.password !== password) {
      throw new Error("Invalid password")
    }

    // Return user data (without password for security)
    const { password: _, ...userWithoutPassword } = user
    return userWithoutPassword
  } catch (error) {
    console.error("Error logging in:", error)
    throw error
  }
}

// Add these new API functions to fetch users and orders

// Fetch all users
export const fetchUsers = async () => {
  try {
    const response = await fetch(`${BASE_URL}/users`)
    if (!response.ok) {
      throw new Error("Failed to fetch users")
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching users:", error)
    throw error
  }
}

// Fetch all orders (you may need to add this to your db.json)
export const fetchOrders = async () => {
  try {
    const response = await fetch(`${BASE_URL}/orders`)
    // If orders endpoint doesn't exist yet, return empty array
    if (response.status === 404) {
      return []
    }
    if (!response.ok) {
      throw new Error("Failed to fetch orders")
    }
    return await response.json()
  } catch (error) {
    console.error("Error fetching orders:", error)
    // Return empty array if endpoint doesn't exist
    return []
  }
}

// Add a new product
export const addProductApi = async (productData) => {
  try {
    const response = await fetch(`${BASE_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    })

    if (!response.ok) {
      throw new Error("Failed to add product")
    }

    return await response.json()
  } catch (error) {
    console.error("Error adding product:", error)
    throw error
  }
}

// Update an existing product
export const updateProductApi = async (productId, productData) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${productId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    })

    if (!response.ok) {
      throw new Error("Failed to update product")
    }

    return await response.json()
  } catch (error) {
    console.error(`Error updating product with ID ${productId}:`, error)
    throw error
  }
}

// Delete a product
export const deleteProductApi = async (productId) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${productId}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      throw new Error("Failed to delete product")
    }

    return true
  } catch (error) {
    console.error(`Error deleting product with ID ${productId}:`, error)
    throw error
  }
}

// Create a new order
export const createOrder = async (orderData) => {
  try {
    // Generate a unique order ID
    const orderId = `ORD-${Date.now().toString().slice(-6)}`
    const orderWithId = {
      ...orderData,
      id: orderId,
    }

    console.log("Sending order data:", orderWithId)

    const response = await fetch(`${BASE_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderWithId),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Server response:", errorText)
      throw new Error("Failed to create order")
    }

    return await response.json()
  } catch (error) {
    console.error("Error creating order:", error)
    throw error
  }
}

// Update order status
export const updateOrderStatus = async (orderId, status) => {
  try {
    // First get the current order
    const orderResponse = await fetch(`${BASE_URL}/orders/${orderId}`)
    if (!orderResponse.ok) {
      throw new Error("Failed to fetch order")
    }

    const order = await orderResponse.json()

    // Update the status
    const updatedOrder = { ...order, status }

    // Send the update
    const response = await fetch(`${BASE_URL}/orders/${orderId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedOrder),
    })

    if (!response.ok) {
      throw new Error("Failed to update order status")
    }

    return await response.json()
  } catch (error) {
    console.error(`Error updating order status for order ${orderId}:`, error)
    throw error
  }
}

// Get order by ID
export const getOrderById = async (orderId) => {
  try {
    const response = await fetch(`${BASE_URL}/orders/${orderId}`)
    if (!response.ok) {
      throw new Error("Failed to fetch order")
    }
    return await response.json()
  } catch (error) {
    console.error(`Error fetching order with ID ${orderId}:`, error)
    throw error
  }
}

