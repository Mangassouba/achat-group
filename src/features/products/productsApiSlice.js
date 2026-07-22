import { apiSlice } from "../apiSlice.js";
import { toQueryString } from "../toQueryString.js";

export const productsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (params) => `/products${toQueryString(params)}`,
      providesTags: (result) =>
        result
          ? [
              ...result.products.map((p) => ({ type: "Product", id: p.id })),
              { type: "Product", id: "LIST" },
            ]
          : [{ type: "Product", id: "LIST" }],
    }),
    getPopularProducts: builder.query({
      query: (limit = 8) => `/products/popular?limit=${limit}`,
      providesTags: [{ type: "Product", id: "POPULAR" }],
    }),
    getRecentProducts: builder.query({
      query: (limit = 8) => `/products/recent?limit=${limit}`,
      providesTags: [{ type: "Product", id: "RECENT" }],
    }),
    getProduct: builder.query({
      query: (idOrSlug) => `/products/${idOrSlug}`,
      providesTags: (result, error, idOrSlug) => [{ type: "Product", id: idOrSlug }],
    }),
    createProduct: builder.mutation({
      query: (body) => ({ url: "/products", method: "POST", body }),
      invalidatesTags: [{ type: "Product", id: "LIST" }, { type: "Product", id: "POPULAR" }, { type: "Product", id: "RECENT" }],
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/products/${id}`, method: "PUT", body }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
        { type: "Product", id: "POPULAR" },
        { type: "Product", id: "RECENT" },
      ],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({ url: `/products/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Product", id: "LIST" }, { type: "Product", id: "POPULAR" }, { type: "Product", id: "RECENT" }],
    }),
    addProductImage: builder.mutation({
      query: ({ productId, ...body }) => ({ url: `/products/${productId}/images`, method: "POST", body }),
      invalidatesTags: (result, error, { productId }) => [{ type: "Product", id: productId }],
    }),
    uploadProductImage: builder.mutation({
      query: ({ productId, file }) => {
        const formData = new FormData();
        formData.append("image", file);
        return { url: `/products/${productId}/images/upload`, method: "POST", body: formData };
      },
      invalidatesTags: (result, error, { productId }) => [{ type: "Product", id: productId }],
    }),
    removeProductImage: builder.mutation({
      query: ({ productId, imageId }) => ({ url: `/products/${productId}/images/${imageId}`, method: "DELETE" }),
      invalidatesTags: (result, error, { productId }) => [{ type: "Product", id: productId }],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetPopularProductsQuery,
  useGetRecentProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useAddProductImageMutation,
  useUploadProductImageMutation,
  useRemoveProductImageMutation,
} = productsApiSlice;
