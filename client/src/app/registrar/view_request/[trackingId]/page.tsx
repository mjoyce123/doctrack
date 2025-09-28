"use client";

import { useAuth } from "@/app/hooks/useAuth";
import { useGetStudentRequestQuery } from "@/state/api";
import { useParams } from "next/navigation";

const RequestDetailsPage = () => {

  useAuth("/login");

  const params = useParams();
  const rawTrackingId = params?.trackingId;

  const trackingId = Array.isArray(rawTrackingId) ? rawTrackingId[0] : rawTrackingId;

  const { data: request, isLoading, isError } = useGetStudentRequestQuery(trackingId!, {
    skip: !trackingId, 
  });

  if (!trackingId) return <div className="text-center mt-10 text-red-600">Invalid Tracking ID.</div>;
  if (isLoading) return <div className="text-center mt-10 text-xl text-blue-600">Loading request details...</div>;
  if (isError || !request) return <div className="text-center mt-10 text-red-600">Request not found.</div>;

  return (
    <div className="flex flex-col items-center justify-center p-6">

      <div className="flex flex-col items-center justify-center bg-white rounded-xl shadow-md p-6 w-full max-w-5xl">
        <p className="text-xl mb-2 font-semibold">
          {/* <strong>Student Name:</strong>  */}
          {request.studentName}
        </p>
        <p className="text-xl mb-2 font-semibold">
          {/* <strong>Request Type:</strong>  */}
          {request.requestType}
        </p>
        <p className="text-xl mb-20">
          {/* <strong>Current Status:</strong>{" "} */}
          <span className="text-blue-600">{request.latestLog?.status}</span>
        </p>


      <span className="text-9xl font-extrabold text-blue-700 mb-6">
        {request.trackingId}
      </span>
      </div>
    </div>
  );
};

export default RequestDetailsPage;
