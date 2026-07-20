import { apiSlice } from "../apiSlice.js";
import { toQueryString } from "../toQueryString.js";

export const deliveriesApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDeliveries: builder.query({
      query: (params) => `/deliveries${toQueryString(params)}`,
      providesTags: (result) =>
        result
          ? [...result.deliveries.map((d) => ({ type: "Delivery", id: d.id })), { type: "Delivery", id: "LIST" }]
          : [{ type: "Delivery", id: "LIST" }],
    }),
    assignDelivery: builder.mutation({
      query: ({ id, assignedToId }) => ({ url: `/deliveries/${id}/assign`, method: "PATCH", body: { assignedToId } }),
      invalidatesTags: [{ type: "Delivery", id: "LIST" }, { type: "Order", id: "LIST" }],
    }),
    updateDeliveryStatus: builder.mutation({
      query: ({ id, status }) => ({ url: `/deliveries/${id}/status`, method: "PATCH", body: { status } }),
      invalidatesTags: [{ type: "Delivery", id: "LIST" }, { type: "Order", id: "LIST" }],
    }),
    updateDelivery: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/deliveries/${id}`, method: "PUT", body }),
      invalidatesTags: [{ type: "Delivery", id: "LIST" }, { type: "Order", id: "LIST" }],
    }),
  }),
});

export const {
  useGetDeliveriesQuery,
  useAssignDeliveryMutation,
  useUpdateDeliveryStatusMutation,
  useUpdateDeliveryMutation,
} = deliveriesApiSlice;
