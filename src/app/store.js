import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "./features/cart/cartSlice"

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    // Add other reducers here as needed
  },
})

export default store

