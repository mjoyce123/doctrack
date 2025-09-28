import { AllRequest } from '@/types/registrar';
import { AlertTriangle } from 'lucide-react';
import React from 'react';

type DeleteRequesProps = {
  isOpen: boolean;
  onClose: () => void;
  onDelete: (id: string) => void;
  requestDetails?: AllRequest;
}

const DeleteReques = ({ isOpen, onClose, onDelete, requestDetails }: DeleteRequesProps) => {
  if (!isOpen || !requestDetails) return null;

  const handleConfirmDelete = async () => {
    await onDelete(requestDetails.id); 
    onClose(); 
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20">
      <div className="relative top-20 mx-auto shadow-lg rounded-2xl bg-gray-50 w-full max-w-xl">
        <div className="col-span-2 bg-blue-800 p-5 rounded-t-xl">
          <h1 className="text-xl font-semibold text-white">Delete Request</h1>
        </div>

        <div className="px-10 pb-10 pt-5">
          <div className="flex flex-col p-5">
            <AlertTriangle className="mx-auto text-red-500 mb-4" size={40} />
            <p className="text-lg text-center">
              Are you sure you want to delete this request?
              <span className="font-semibold text-sidebarIcon block">{requestDetails.studentName}</span>
              <span className="font-semibold text-sidebarIcon block">{requestDetails.requestType}</span>
              <span className="font-semibold text-sidebarIcon block">{requestDetails.trackingId}</span>
            </p>
          </div>

          <div className="flex gap-3 justify-center mt-5">
            <button
              onClick={onClose}
              type="button"
              className="px-4 py-2 text-lg bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              No, Keep it.
            </button>

            <button
              className="px-4 py-2 text-lg text-white rounded bg-red-500 hover:bg-red-700"
              onClick={handleConfirmDelete}
            >
              Yes, Delete!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteReques;
