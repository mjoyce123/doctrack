"use client";

import { PlusCircle, CircleAlert, KeyRoundIcon } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import toast, { Toaster } from "react-hot-toast";
import CreateRequestModal from "./CreateRequestModal";
import { useCreateStudentRequestMutation, useGetMeQuery, useGetStudentRequestQuery, useLogoutMutation, useUpdateRequestStatusMutation } from "@/state/api";
import { RequestItemFormData } from "@/types/registrar";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/useAuth";

const statusOptions = [
  "RELEASED",
  "FOR RELEASING",
  "APPROVED",
  "IN PROCESS",
  "RECEIVED",
];

const Registrar = () => {
  useAuth("/login");
  
  const { data: userLoggedIn } = useGetMeQuery();

  const router = useRouter();

  const [trackingId, setTrackingId] = useState("");
  const [submittedTrackingId, setSubmittedTrackingId] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [message, setMessage] = useState("");

  const [isCreateRequestModal, setIsCreateRequestModal] = useState(false);

  const [updateRequestStatus] = useUpdateRequestStatusMutation();

  const {
    data: request,
    isLoading,
    isError,
    isFetching,
  } = useGetStudentRequestQuery(submittedTrackingId, {
    skip: !submittedTrackingId,
  });

  const [createRequest] = useCreateStudentRequestMutation();
  const handleCreateRequest = async (requestItemData: RequestItemFormData) => {
    try {
      const created = await createRequest(requestItemData).unwrap();
      // console.log("Created", created);

      window.open(`/registrar/view_request/${created.trackingId}`, "_blank");

      toast.success("Request Created!");

    } catch (error) {
      console.error(error);
      toast.error("Failed to create request");
    }
  };

  const [logoutMutation] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutMutation().unwrap(); 
      toast.success("Logged out successfully!");
      router.push("/login"); // redirect back to login
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Failed to logout");
    }
  };

  const handleTrack = () => {
    if (!trackingId.trim()) return;
    setSubmittedTrackingId(trackingId.trim().toUpperCase());
    setMessage("");
    setNewStatus("");
  };

  return (
    <div className="flex flex-col  justify-center">
      <Toaster position="top-right" reverseOrder={false} />
      
      <div className="flex justify-between p-4">
        <div className="flex gap-2">
          <Link href="/registrar/requests">
            <div className="cursor-pointer flex items-center rounded-md px-4 py-2 bg-green-600 hover:bg-green-500 gap-2 transition-colors">
              <span className="font-semibold text-lg text-gray-50">VIEW REQUESTS</span>
            </div>
          </Link>


          {userLoggedIn?.user.role === "SUPER_ADMIN" && (
            <Link href="/registrar/user-management">
              <div className="cursor-pointer flex items-center rounded-md px-4 py-2 bg-purple-600 hover:bg-purple-500 gap-2 transition-colors">
                <span className="font-semibold text-lg text-gray-50">USER MANAGEMENT</span>
              </div>
            </Link>
          )}
        </div>

        <div className="flex gap-x-3 items-center">

          <span className="text-white font-semibold text-2xl">
            {userLoggedIn?.user.username}
          </span>


          <Link href="/registrar/change-password">
            <button className="p-2 hover:bg-gray-400 rounded-full">
              <KeyRoundIcon className="text-white" size={20} />
            </button>
          </Link>

          <button
              onClick={handleLogout}
              className="cursor-pointer flex items-center rounded-md px-4 py-2 bg-blue-600 hover:bg-blue-500 gap-2 transition-colors"
            >
              <span className="font-semibold text-lg text-gray-50">LOGOUT</span>
          </button>

        </div>

      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="w-full max-w-5xl bg-white/80 shadow-md rounded-xl p-6 flex flex-col items-center gap-4 ">

          <h1 className="text-4xl mt-8 text-center font-semibold mb-10">
            ONLINE DOCUMENT TRACKING SYSTEM
          </h1>

          {/* Input */}
          <input
            type="text"
            name="trackingNumber"
            placeholder="Enter Tracking Number"
            className="block w-3/4 border-gray-500 border-2 p-4 rounded text-lg"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            autoComplete="off" 
          />

          {/* Buttons */}
          <div className="flex justify-center items-center gap-3">
            <button
              onClick={handleTrack}
              className="bg-blue-500 text-white py-2 px-10 font-semibold text-lg rounded-md border border-blue-500 hover:bg-blue-600"
            >
              TRACK
            </button>

            <button
              onClick={() => {
                setIsCreateRequestModal(true);
              }}
              className="flex items-center bg-yellow-400 gap-1 text-white py-2 px-10 font-semibold text-lg rounded-md hover:bg-yellow-500"
            >
              <PlusCircle size={20} />
              CREATE REQUEST
            </button>
          </div>

          {/* STATUS DISPLAY */}
          <div className="flex flex-col items-center justify-center mt-4 text-center w-full">
            {isLoading || isFetching ? (
              <div className="text-blue-600 text-xl">Loading...</div>
            ) : isError ? (
              <div className="text-red-600 text-xl flex items-center gap-2">
                <CircleAlert className="text-red-500" size={20} />
                Something went wrong. Please try again.
              </div>
            ) : submittedTrackingId && !request ? (
              <div className="text-red-600 text-xl">Tracking ID not found.</div>
            ) : request ? (
              <>
                <div className="text-xl font-medium">
                  <p>STUDENT NAME: {request.studentName}</p>
                  <p>REQUEST: {request.requestType}</p>
                  <p>
                    CURRENT STATUS:{" "}
                    <span className="text-blue-700">{request.latestLog?.status}</span>
                  </p>
                </div>

                <div className="mt-6 flex flex-col items-center">
                  {request.latestLog?.status === "RELEASED" ? (
                    <p className="text-red-600 font-medium mt-4">
                      This request is already released and can no longer be updated.
                    </p>
                  ) : (
                    <>
                      <FormControl fullWidth sx={{ maxWidth: 300, marginBottom: 2 }}>
                        <InputLabel id="status-select-label">New Status</InputLabel>
                        <Select
                          name="current_status"
                          labelId="status-select-label"
                          id="status-select"
                          value={newStatus}
                          label="New Status"
                          onChange={(e) => setNewStatus(e.target.value)}
                          disabled={request.latestLog?.status === "RELEASED"} // ✅ disables dropdown
                        >
                          <MenuItem value="">
                            <em>-- Select New Status --</em>
                          </MenuItem>
                          {statusOptions.map((status) => (
                            <MenuItem key={status} value={status}>
                              {status}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>

                      <button
                        onClick={async (e) => {
                          e.preventDefault();

                          if (!newStatus) {
                            toast.error("Please select a new status before updating.");
                            return;
                          }

                          try {
                            if (!userLoggedIn?.user.sub) {
                              toast.error("User not logged in yet.");
                              return;
                            }

                            await updateRequestStatus({
                              trackingId: submittedTrackingId,
                              status: newStatus,
                              updatedById: userLoggedIn.user.sub,
                            }).unwrap();

                            toast.success("Status updated successfully!");
                            setMessage("Status updated successfully.");
                          } catch (error) {
                            console.error(error);
                            toast.error("Failed to update status.");
                          }
                        }}
                        className="bg-green-600 text-lg hover:bg-green-700 text-white py-2 px-6 rounded-md font-medium disabled:opacity-50"
                        disabled={request.latestLog?.status === "RELEASED"} 
                      >
                        UPDATE STATUS
                      </button>
                    </>
                  )}

                  {message && (
                    <p className="mt-4 text-green-600 font-medium">{message}</p>
                  )}
                </div>
              </>
            ) : null}

          </div>
        </div>
      </div>


      <CreateRequestModal
        isOpen={isCreateRequestModal}
        onClose={() => setIsCreateRequestModal(false)}
        onCreate={handleCreateRequest}
      />
    </div>
  );
};

export default Registrar;
