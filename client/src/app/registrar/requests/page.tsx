'use client'

import { useState } from 'react'
import { useDeleteRequestMutation, useEditInfoRequestMutation, useGetAllRequestQuery } from '@/state/api'
import BackSearch from './BackSearch';
import { useRouter } from 'next/navigation';
import { AllRequest } from '@/types/registrar';
import { BadgeCheck, PencilLineIcon, Trash2Icon } from 'lucide-react';
import EditIfoRequest from './(components)/EditIfoRequest';
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from '@/app/hooks/useAuth';
import DeleteReques from './(components)/DeleteReques';

const Request = () => {
  useAuth("/login");
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterTab, setFilterTab] = useState<"ALL" | "RELEASED" | "ONGOING">("ALL");
  const [requestDetails, setRequestDetails] = useState<AllRequest>();
  const [isEditRequestModalOpen, setIsEditRequestModalOpen] = useState(false)
  const [isDeleteRequestModalOpen, setIsDeleteRequestModalOpen] = useState(false)

  const { data: requests, isLoading, isError } = useGetAllRequestQuery({ search: searchTerm }, {
    pollingInterval: 5000,
    skipPollingIfUnfocused: true
  });

  const handleEditRequestClick = (reqInfo: AllRequest) => {
    setRequestDetails(reqInfo);
    setIsEditRequestModalOpen(true);
  };

  const handleDeleteRequestClick = (reqInfo: AllRequest) => {
    setRequestDetails(reqInfo);
    setIsDeleteRequestModalOpen(true);
  };

  const [editRequest] = useEditInfoRequestMutation();

  const handleEditRequest = async (id: string, updatedInfo: Partial<AllRequest>) => {
    try {
      await editRequest({ id, updatedRequestInfo: updatedInfo }).unwrap();
      toast.success("Request Updated!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update request");
    }
  };


  const [deleteRequest] = useDeleteRequestMutation();

  const handleDelete = async (id: string) => {
    try {
      await deleteRequest({ id }).unwrap();
      toast.success("Request deleted successfully!");
    } catch (error) {
      console.log("eeror", error);
      toast.error("Failed to delete request!");
    }
  };

  if (isLoading) return <div className='py-4'>Loading...</div>
  if (isError) return <div className='text-center text-red-500 py-4'>Failed to fetch requests.</div>

  const filteredRequests = requests?.filter((req: AllRequest) => {
    if (filterTab === "RELEASED") return req.latestLog?.status === "RELEASED";
    if (filterTab === "ONGOING") return req.latestLog?.status !== "RELEASED";
    return true;
  });

  return (
    <div className='w-full p-5'>
      <Toaster position="top-right" reverseOrder={false} />
      <div className='w-full h-[75vh] bg-white rounded-md p-3 overflow-auto'>
        <BackSearch
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onBackClick={() => router.push('/registrar')}
        />

        {/* Tabs */}
        <div className="flex gap-3 mt-3 mb-3">
          <button onClick={() => setFilterTab("ALL")} className={`px-4 py-2 rounded-md border ${filterTab === "ALL" ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"}`}>
            All
          </button>
          <button onClick={() => setFilterTab("RELEASED")} className={`px-4 py-2 rounded-md border ${filterTab === "RELEASED" ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"}`}>
            Released
          </button>
          <button onClick={() => setFilterTab("ONGOING")} className={`px-4 py-2 rounded-md border ${filterTab === "ONGOING" ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"}`}>
            Ongoing
          </button>
        </div>

        {/* Table */}
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 p-2 text-left">Tracking ID</th>
              <th className="border border-gray-300 p-2 text-left">Student Name</th>
              <th className="border border-gray-300 p-2 text-left">Request Type</th>
              <th className="border border-gray-300 p-2 text-left">Date created</th>
              <th className="border border-gray-300 p-2 text-left">Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests && filteredRequests.length > 0 ? (
              filteredRequests.map((req: AllRequest) => (
                <tr key={req.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 p-2">{req.trackingId}</td>
                  <td className="border border-gray-300 p-2">{req.studentName}</td>
                  <td className="border border-gray-300 p-2">{req.requestType}</td>
                  <td className="border border-gray-300 p-2">
                    {new Date(req.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </td>
                  <td className="border border-gray-300 p-2 text-blue-600">{req.latestLog?.status}</td>
                  <td className='border border-gray-300 p-2'>
                    <div className='flex justify-center items-center gap-x-3'>
                      {req.latestLog?.status === "RELEASED" ? (
                        <BadgeCheck className="w-6 h-6 text-blue-500" />
                      ) : (
                        <div className='flex gap-x-2'>
                          <PencilLineIcon
                            className='w-6 h-6 text-green-500 hover:text-green-700 cursor-pointer'
                            onClick={() => handleEditRequestClick(req)}
                          />
                          <Trash2Icon
                            className='w-6 h-6 text-red-500 hover:text-red-700 cursor-pointer'
                            onClick={() => handleDeleteRequestClick(req)}
                          />
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="border border-gray-300 p-4 text-center text-gray-500">
                  No requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <EditIfoRequest
        isOpen={isEditRequestModalOpen}
        onClose={() => setIsEditRequestModalOpen(false)}
        onEdit={handleEditRequest}
        reqeustInfo={requestDetails}
      />

      <DeleteReques isOpen={isDeleteRequestModalOpen} onClose={() => setIsDeleteRequestModalOpen(false)} requestDetails={requestDetails} onDelete={handleDelete} />
    </div>
  )
}

export default Request;
