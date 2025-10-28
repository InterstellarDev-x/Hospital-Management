import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi"
import apiEndPOints from "../url";

export const favouriteApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        addFavourite: build.mutation({
            query: (data) => ({
                url:    apiEndPOints.FAVOURITE_ADD,
                method: 'POST',
                data: data
            }),
            invalidatesTags: [tagTypes.favourite]
        }),
        removeFavourite: build.mutation({
            query: (data) => ({
                url:    apiEndPOints.FAVOURITE_REMOVE,
                method: 'POST',
                data: data
            }),
            invalidatesTags: [tagTypes.favourite]
        }),
        getFavourite: build.query({
            query: () => ({
                url:    apiEndPOints.FAVOURITE_GET,
                method: 'GET'
            }),
            providesTags: [tagTypes.favourite]
        }),
    })
})

export const { useGetFavouriteQuery, useAddFavouriteMutation, useRemoveFavouriteMutation } = favouriteApi;