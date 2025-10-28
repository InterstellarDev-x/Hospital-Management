import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi"
import apiEndPOints from "../url";

export const timeSlotApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        createTimeSlot: build.mutation({
            query: ({ data }) => ({
                url:    apiEndPOints.TIMELOT_CREATE,
                method: 'POST',
                data: data
            }),
            invalidatesTags: [tagTypes.timeSlot]
        }),
        getAllTimeSlot: build.query({
            query: () => ({
                url:    apiEndPOints.TIMELOT_ALL,
                method: 'GET'
            }),
            providesTags: [tagTypes.timeSlot]
        }),
        getTimeSlot: build.query({
            query: (id) => ({
                url: apiEndPOints.TIMELOT_SINGLE(id),
                method: 'GET'
            }),
            providesTags: [tagTypes.timeSlot]
        }),
        getAppointmentTime: build.query({
            query: ({ day, id, clinicId }) => ({
                url: apiEndPOints.TIMELOT_APPOINTMENT_TIME(id),
                method: 'GET',
                params: { day: day, clinicId: clinicId }
            }
            ),
            providesTags: [tagTypes.timeSlot]
        }),
        getDoctorTimeSlot: build.query({
            query: (arg) => ({
                url:    apiEndPOints.TIMELOT_DOCTOR_SLOT,
                method: 'GET',
                params: arg
            }),
            providesTags: [tagTypes.timeSlot]
        }),
        deleteTimeSlot: build.mutation({
            query: (payload) => ({
                url:    apiEndPOints.TIMELOT_DELETE,
                method: 'DELETE',
                data: payload
            }),
            invalidatesTags: [tagTypes.timeSlot]
        }),
        UpdateTimeSlot: build.mutation({
            query: (data) => ({
                url: apiEndPOints.TIMELOT_UPDATE,
                method: 'PATCH',
                data: data
            }),
            invalidatesTags: [tagTypes.timeSlot]
        }),
    })
})

export const {
    useGetAllTimeSlotQuery,
    useDeleteTimeSlotMutation,
    useLazyGetDoctorTimeSlotQuery,
    useGetTimeSlotQuery,
    useUpdateTimeSlotMutation,
    useCreateTimeSlotMutation,
    useLazyGetAppointmentTimeQuery
} = timeSlotApi;