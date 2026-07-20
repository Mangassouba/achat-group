import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../features/apiSlice.js";
import authReducer from "../features/auth/authSlice.js";
import cartReducer from "../features/cart/cartSlice.js";

const CART_STORAGE_KEY = "achat-group-cart";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
});

let previousCart = store.getState().cart;
store.subscribe(() => {
  const cart = store.getState().cart;
  if (cart !== previousCart) {
    previousCart = cart;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.items));
  }
});
