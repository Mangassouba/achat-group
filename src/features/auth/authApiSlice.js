import { apiSlice } from "../apiSlice.js";

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),
    login: builder.mutation({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
    }),
    logout: builder.mutation({
      query: () => ({ url: "/auth/logout", method: "POST" }),
    }),
    refreshSession: builder.mutation({
      query: () => ({ url: "/auth/refresh", method: "POST" }),
    }),
    getMe: builder.query({
      query: () => "/auth/me",
      providesTags: ["Me"],
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useRefreshSessionMutation,
  useGetMeQuery,
  useLazyGetMeQuery,
} = authApiSlice;
