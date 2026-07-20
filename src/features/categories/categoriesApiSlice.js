import { apiSlice } from "../apiSlice.js";
import { toQueryString } from "../toQueryString.js";

export const categoriesApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: (params) => `/categories${toQueryString(params)}`,
      providesTags: (result) =>
        result
          ? [...result.categories.map((c) => ({ type: "Category", id: c.id })), { type: "Category", id: "LIST" }]
          : [{ type: "Category", id: "LIST" }],
    }),
    getCategory: builder.query({
      query: (idOrSlug) => `/categories/${idOrSlug}`,
    }),
    createCategory: builder.mutation({
      query: (body) => ({ url: "/categories", method: "POST", body }),
      invalidatesTags: [{ type: "Category", id: "LIST" }],
    }),
    updateCategory: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/categories/${id}`, method: "PUT", body }),
      invalidatesTags: [{ type: "Category", id: "LIST" }],
    }),
    deleteCategory: builder.mutation({
      query: (id) => ({ url: `/categories/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Category", id: "LIST" }],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoriesApiSlice;
