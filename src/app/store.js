import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../features/apiSlice.js";
import authReducer from "../features/auth/authSlice.js";
import cartReducer from "../features/cart/cartSlice.js";
import themeReducer from "../features/theme/themeSlice.js";

const CART_STORAGE_KEY = "achat-group-cart";
const THEME_STORAGE_KEY = "achat-group-admin-theme";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    cart: cartReducer,
    theme: themeReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
});

let previousCart = store.getState().cart;
let previousTheme = store.getState().theme;
store.subscribe(() => {
  const state = store.getState();

  if (state.cart !== previousCart) {
    previousCart = state.cart;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart.items));
  }

  if (state.theme !== previousTheme) {
    previousTheme = state.theme;
    localStorage.setItem(THEME_STORAGE_KEY, state.theme.mode);
  }
});
