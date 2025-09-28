"use client";

import { useGetStudentRequestDataQuery } from '@/state/api';
import { CircleAlert } from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';
import TrackingStepper from './(components)/TrackingStepper';
import { useAuth } from '../hooks/useAuth';

const Homepage = () => {
  useAuth("/registrar", false);

  const [trackingId, setTrackingId] = useState("");
  const [submittedTrackingId, setSubmittedTrackingId] = useState("");

  const { data: request, isLoading, isError } = useGetStudentRequestDataQuery(submittedTrackingId, { 
    pollingInterval: 5000,
    skipPollingIfUnfocused: true,
    skip: !submittedTrackingId 
  });

  const handleTrack = () => {
    if (trackingId.trim() !== "") {
      setSubmittedTrackingId(trackingId.trim());
    }
  };

  return (
    <div className="flex flex-col justify-center">
      <div className="flex justify-end p-4">
        <Link href="/login">
          <div className="cursor-pointer flex items-center rounded-md px-4 py-2 bg-blue-600 hover:text-blue-200 hover:bg-blue-300 gap-2 transition-colors">
            <span className="font-semibold text-lg text-gray-50">LOGIN</span>
          </div>
        </Link>
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="w-full max-w-5xl bg-white/80 shadow-md rounded-xl py-10 flex flex-col items-center gap-4 ">
          <h1 className="text-4xl text-center font-semibold mb-10">
            Document Tracker
          </h1>

          <div className="flex flex-col items-center">
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                name="trackingNumber"
                placeholder="Enter Tracking Number"
                className="block w-[30vw] border-gray-500 border-2 p-4 rounded"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                autoComplete="off"
              />
              <button
                onClick={handleTrack}
                className="bg-blue-700 text-white py-2 px-10 font-semibold text-lg rounded-md hover:bg-blue-500"
              >
                TRACK
              </button>
            </div>

            {isLoading ? (
              <div className="text-blue-600 text-xl mt-4">Loading...</div>
            ) : isError ? (
              <div className="text-red-600 text-xl mt-4 flex items-center gap-2">
                <CircleAlert className="text-red-500" size={20} />
                Something went wrong. Please try again.
              </div>
            ) : submittedTrackingId && !request ? (
              <div className="text-red-600 text-xl mt-4">
                Tracking ID not found.
              </div>
            ) : request ? (
              <>
                <div className="mt-4 mb-4 flex flex-col items-center text-2xl font-medium">
                  <p className="text-center">{request.studentName.toUpperCase()}</p>
                  <span className="text-blue-500 text-center">
                    {request.requestType.toUpperCase()}
                  </span>
                </div>
                <TrackingStepper request={request} />
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
