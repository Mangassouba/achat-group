import { apiSlice } from "../apiSlice.js";
import { toQueryString } from "../toQueryString.js";

export const ordersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation({
      query: (body) => ({ url: "/orders", method: "POST", body }),
      invalidatesTags: [{ type: "Order", id: "LIST" }, { type: "Order", id: "STATS" }, { type: "Product", id: "LIST" }],
    }),
    getOrder: builder.query({
      query: (id) => `/orders/${id}`,
      providesTags: (result, error, id) => [{ type: "Order", id }],
    }),
    getMyOrders: builder.query({
      query: () => "/orders/mine",
      providesTags: [{ type: "Order", id: "MINE" }],
    }),
    getAllOrders: builder.query({
      query: (params) => `/orders${toQueryString(params)}`,
      providesTags: (result) =>
        result
          ? [...result.orders.map((o) => ({ type: "Order", id: o.id })), { type: "Order", id: "LIST" }]
          : [{ type: "Order", id: "LIST" }],
    }),
    getOrderStats: builder.query({
      query: () => "/orders/stats",
      providesTags: [{ type: "Order", id: "STATS" }],
    }),
    updateOrderStatus: builder.mutation({
      query: ({ id, status }) => ({ url: `/orders/${id}/status`, method: "PATCH", body: { status } }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Order", id },
        { type: "Order", id: "LIST" },
        { type: "Order", id: "STATS" },
        { type: "Delivery", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useGetOrderQuery,
  useGetMyOrdersQuery,
  useGetAllOrdersQuery,
  useGetOrderStatsQuery,
  useUpdateOrderStatusMutation,
} = ordersApiSlice;
