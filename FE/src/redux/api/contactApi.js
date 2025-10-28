import { baseApi } from "./baseApi"
import apiEndPOints from "../url";
export const contactApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        contact: build.mutation({
            query: (data) => ({
                url: apiEndPOints.CONTACT,
                method: 'POST',
                data: data,
            })
        }),

    })
})

export const { useContactMutation } = contactApi;