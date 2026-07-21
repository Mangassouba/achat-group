import { apiSlice } from "../apiSlice.js";
import { toQueryString } from "../toQueryString.js";

export const stockMovementsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getStockMovements: builder.query({
      query: ({ productId, ...params }) => `/products/${productId}/stock-movements${toQueryString(params)}`,
      providesTags: (result, error, { productId }) => [{ type: "StockMovement", id: productId }],
    }),
    createStockMovement: builder.mutation({
      query: ({ productId, ...body }) => ({ url: `/products/${productId}/stock-movements`, method: "POST", body }),
      invalidatesTags: (result, error, { productId }) => [
        { type: "StockMovement", id: productId },
        { type: "Product", id: productId },
        { type: "Product", id: "LIST" },
        { type: "Product", id: "POPULAR" },
        { type: "Product", id: "RECENT" },
      ],
    }),
  }),
});

export const { useGetStockMovementsQuery, useCreateStockMovementMutation } = stockMovementsApiSlice;
