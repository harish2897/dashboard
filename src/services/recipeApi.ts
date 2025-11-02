import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Recipe, ApiResponse } from './recipeTypes';

export const recipeApi = createApi({
  reducerPath: 'recipeApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  endpoints: (builder) => ({
    getRecipes: builder.query<ApiResponse, void>({
      query: () => 'recipes',
    }),
    searchRecipes: builder.query<ApiResponse, string>({
      query: (searchTerm) => `recipes/search?q=${searchTerm}`,
    }),
    getRecipeById: builder.query<Recipe, number>({
      query: (id) => `recipes/${id}`,
    }),
  }),
});

export const {
  useGetRecipesQuery,
  useSearchRecipesQuery,
  useGetRecipeByIdQuery,
} = recipeApi;