import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi"
import apiEndPOints from "../url";

export const reviewApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getAllReviews: build.query({
            query: (args) => ({
                url:    apiEndPOints.REVIEW_ALL,
                method: 'GET',
                params: args
            }),
            providesTags: [tagTypes.reviews]
        }),
        getSingleReview: build.query({
            query: (id) => ({
                url: apiEndPOints.REVIEW_SINGLE(id),
                method: 'GET'
            }),
            providesTags: [tagTypes.reviews]
        }),
        getDoctorReviews: build.query({
            query: (id) => ({
                url: apiEndPOints.REVIEW_DOCTOR_REVIEW(id),
                method: 'GET'
            }),
            providesTags: [tagTypes.reviews]
        }),
        replyReviews: build.query({
            query: ({id, data}) => ({
                url:    apiEndPOints.REVIEW_REPLY(id),
                method: 'PATCH',
                data: data
            }),
            providesTags: [tagTypes.reviews]
        }),
        createReview: build.mutation({
            query: ({ data }) => ({
                url:    apiEndPOints.REVIEW_CREATE,
                method: 'POST',
                data: data
            }),
            invalidatesTags: [tagTypes.reviews]
        }),
        deleteReview: build.query({
            query: (id) => ({
                url: apiEndPOints.REVIEW_DELETE(id),
                method: 'DELETE',
            }),
            invalidatesTags: [tagTypes.reviews]
        }),
        updateReview: build.query({
            query: ({ id, data }) => ({
                url: apiEndPOints.REVIEW_UPDATE(id),
                method: 'PATCH',
                data: data
            }),
            invalidatesTags: [tagTypes.reviews]
        })
    })
})

export const {
    useCreateReviewMutation,
    useDeleteReviewQuery,
    useGetAllReviewsQuery,
    useGetDoctorReviewsQuery,
    useGetSingleReviewQuery,
    useUpdateReviewQuery,
    useReplyReviewsQuery,
} = reviewApi;