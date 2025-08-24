import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartList: [],
  totalAmount: 0,
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, num } = action.payload;
      const existingItem = state.cartList.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        existingItem.qty += num;
      } else {
        state.cartList.push({
          id: product.id,
          productName: product.productName,
          imgUrl: product.imgUrl,
          price: product.price,
          qty: num,
          discount: product.discount || 0
        });
      }

      // Recalculate totals
      state.totalQuantity = state.cartList.reduce(
        (total, item) => total + item.qty,
        0
      );
      state.totalAmount = state.cartList.reduce(
        (total, item) => total + item.qty * item.price,
        0
      );
    },
    decreaseQty: (state, action) => {
      const item = action.payload;
      const existingItem = state.cartList.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem.qty === 1) {
        state.cartList = state.cartList.filter(
          (cartItem) => cartItem.id !== item.id
        );
      } else {
        existingItem.qty--;
      }

      // Recalculate totals
      state.totalQuantity = state.cartList.reduce(
        (total, item) => total + item.qty,
        0
      );
      state.totalAmount = state.cartList.reduce(
        (total, item) => total + item.qty * item.price,
        0
      );
    },
    deleteProduct: (state, action) => {
      const item = action.payload;
      state.cartList = state.cartList.filter(
        (cartItem) => cartItem.id !== item.id
      );

      // Recalculate totals
      state.totalQuantity = state.cartList.reduce(
        (total, item) => total + item.qty,
        0
      );
      state.totalAmount = state.cartList.reduce(
        (total, item) => total + item.qty * item.price,
        0
      );
    },
    clearCart: (state) => {
      state.cartList = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    }
  },
});

export const { addToCart, decreaseQty, deleteProduct, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
