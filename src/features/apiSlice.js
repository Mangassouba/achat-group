import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setCredentials, logoutLocal } from "./auth/authSlice.js";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.accessToken;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

let refreshPromise = null;

async function baseQueryWithReauth(args, api, extraOptions) {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401 && !args?.url?.includes("/auth/")) {
    refreshPromise ??= rawBaseQuery(
      { url: "/auth/refresh", method: "POST" },
      api,
      extraOptions
    ).finally(() => {
      refreshPromise = null;
    });

    const refreshResult = await refreshPromise;

    if (refreshResult.data) {
      api.dispatch(setCredentials(refreshResult.data));
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logoutLocal());
    }
  }

  return result;
}

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Product", "Category", "Order", "User", "Delivery", "Me", "Notification", "StockMovement"],
  endpoints: () => ({}),
});
