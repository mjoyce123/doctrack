import { AllRequest, NewUser, StudentRequest, User } from "@/types/registrar";
import { StudentRequestData } from "@/types/student";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Requests {
  id: string
  trackingId: string 
  email: string
  student_name: string
  request_type: string
  current_status: string
  created_at: string
  updated_at: string
}

export type NewRequests = {
  trackingId: string | null;
  student_name: string;
  request_type: string;
  email: string | null;
  user_id: string;
};

export interface UserMe {
  sub: string;       // The user ID from JWT
  username: string;  // Username or email
  role: string;      // User role, e.g., "STAFF"
  exp: number;       // JWT expiration timestamp
  iat: number;       // JWT issued-at timestamp
}

  export const api = createApi({
    baseQuery: fetchBaseQuery({ 
      baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
      credentials: "include",
    }),
    reducerPath: "api",
    tagTypes: ["Request", "RequestsList", "UserList", "User"],
    endpoints: (build) => ({

      //Get single request (used in view page)
      getStudentRequestByTrackingId: build.query<Requests, string>({
        query: (trackingId) => ({
          url: `/registrar/view_request/${trackingId}`,
          method: "GET",
        }),
        providesTags: (result, error, trackingId) => 
          result ? [{ type: "Request", id: trackingId }] : [],
      }),

      //Get all requests (used in table)
      getAllRequest: build.query<AllRequest[], { search?: string } | void>({
        query: (params) => ({
          url: "/registrar/requests",
          params: {
            ...(params?.search && { search: params.search }),
          },
        }),
        providesTags: ["RequestsList"],
      }),

      //Create new request → refetch the list
      createStudentRequest: build.mutation<Requests, NewRequests>({
        query: (newRequest) => ({
          url: "/registrar/createRequest",
          method: "POST",
          body: newRequest,
        }),
        invalidatesTags: ["RequestsList"],
      }),

      EditInfoRequest: build.mutation<AllRequest, {id: string; updatedRequestInfo: Partial<AllRequest>}>({
        query: ({ id, updatedRequestInfo })=>({
          url: `/registrar/requests/${id}`,
          method: "PATCH",
          body: updatedRequestInfo,
        }),
        invalidatesTags: (result, error, { id }) => [
          { type: "Request", id },
          "RequestsList", 
        ],
      }),

      //Update request status → refetch both the single request and the list
      updateRequestStatus: build.mutation<Requests, { trackingId: string; status: string; updatedById: string }>({
        query: ({ trackingId, status, updatedById }) => ({
          url: `/registrar/${trackingId}`,
          method: "PUT",
          body: { status, updatedById },
        }),
        invalidatesTags: (result, error, { trackingId }) => [
          { type: "Request", id: trackingId },
          "RequestsList",
        ],
      }),

      deleteRequest: build.mutation<{ message: string }, { id: string }>({
        query: ({ id }) => ({
          url: `/registrar/requests/delete/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["RequestsList"],
      }),


      

      // Optional: student-related queries
      getStudentRequest: build.query<StudentRequest, string>({
        query: (trackingId) => ({
          url: `/${trackingId}`,
          method: "GET",
        }),
        providesTags: (result, error, trackingId) => 
          result ? [{ type: "Request", id: trackingId }] : [],
      }),

      getStudentRequestData: build.query<StudentRequestData, string>({
        query: (trackingId) => ({
          url: `/student/${trackingId}`,
          method: "GET",
        }),
        providesTags: (result, error, trackingId) => 
          result ? [{ type: "Request", id: trackingId }] : [],
      }),


      getAllNonAdminUser: build.query<User[], {search?: string } | void>({
        query: (params) => ({
          url: "/registrar/user-management",
          params: {
            ...(params?.search && { search: params.search }),
          },
        }),
        providesTags: ["UserList"],
      }),

      createUser: build.mutation<User, NewUser>({
        query: (newUser) => ({
          url: "/registrar/user-management/create-user",
          method: "POST",
          body: newUser,
        }),
        invalidatesTags: ['UserList'],
      }),

      updateUserDetails: build.mutation<User, {id: string; updatedUserDetails: Partial<NewUser>}>({
        query: ({id, updatedUserDetails }) => ({
          url: `/registrar/user-management/edit-user/${id}`,
          method: "PATCH",
          body: updatedUserDetails,
        }),
        invalidatesTags: ['UserList'],
      }), 

      login: build.mutation<{ ok: boolean; user: { id: string; username: string; role: string } }, { username: string; password: string }>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
        credentials: "include", 
        headers: { "Content-Type": "application/json" },
      }),
    }),
    refresh: build.mutation<{ ok: boolean }, void>({
      query: () => ({
        url: "/auth/refresh",
        method: "POST",
      }),
      invalidatesTags: ["User"],
    }),
    logout: build.mutation<{ ok: boolean }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
        credentials: "include",
      }),
      invalidatesTags: ["User"],
    }),
    getMe: build.query<{ ok: boolean; user: UserMe }, void>({
      query: () => ({
        url: "/auth/me",
        method: "GET",
        credentials: "include",
      }),
      providesTags: ["User"],
    }),
    changePassword: build.mutation<
      { message: string }, // Response type
      { id: string; currPassword: string; newPassword: string } // Body
    >({
      query: ({ id, currPassword, newPassword }) => ({
        url: `/auth/change-password/${id}`,
        method: "PUT",
        body: { currPassword, newPassword },
        credentials: "include",
      }),
    }),


    resetPassword: build.mutation<void, { id: string }>({
      query: ({id}) => ({
        url: `/registrar/user-management/reset-pass/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["UserList"],
    }),

    })


  });


export const {
  useGetStudentRequestQuery,
  useUpdateRequestStatusMutation,
  useCreateStudentRequestMutation,

  useGetStudentRequestDataQuery,
  useDeleteRequestMutation,

  useGetAllRequestQuery,

  useGetStudentRequestByTrackingIdQuery,

  useEditInfoRequestMutation,

  useGetAllNonAdminUserQuery,
  useCreateUserMutation,
  useUpdateUserDetailsMutation,
  useLoginMutation, 
  useRefreshMutation, 
  useLogoutMutation,
  useGetMeQuery,
  useChangePasswordMutation,
  useResetPasswordMutation,
} = api;