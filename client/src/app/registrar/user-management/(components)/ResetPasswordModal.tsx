import React from 'react'
import { User } from '@/types/registrar';
import { CircleAlert } from 'lucide-react';

type ResetPasswordProps = {
  isOpen: boolean;
  onClose: () => void;
  userDetails?: User;
  onResetPassword: (id: string) => void;
}

const ResetPasswordModal = ({ isOpen, onClose, userDetails, onResetPassword }: ResetPasswordProps) => {

  if(!userDetails) return null;

  const handleConfirm = () => {
    onResetPassword(userDetails.id);
  };


  if(!isOpen) return null;

  return (
    <div className='fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20'>
      <div className='relative top-20 mx-auto shadow-lg rounded-2xl bg-gray-50 w-full max-w-xl '>
        <div className='col-span-2 bg-blue-800 p-5 rounded-t-xl'>
          <h1 className='text-xl font-semibold text-white'>Reset Password</h1>
        </div>

        {/* Selected User Section */}
        <div className="p-10">
          <p className="font-semibold text-gray-900 mb-2">Selected User</p>

          <div className="grid grid-cols-2 gap-4 bg-gray-100 p-4 rounded-lg border border-gray-300">
            {/* Left Column */}
            <div className="flex flex-col space-y-2">
              <p className="text-gray-600">
                <span className="font-medium">Full Name:</span>{' '}
                <span className="text-gray-800">
                  {userDetails?.firstName} {userDetails?.lastName}
                </span>
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Access:</span>{' '}
                <span className="text-gray-800">{userDetails?.role}</span>
              </p>
            </div>

            {/* Right Column */}
            <div className="flex flex-col space-y-2">
              <p className="text-gray-600">
                <span className="font-medium">Username:</span>{' '}
                <span className="text-gray-800  font-mono">{userDetails?.username}</span>
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Password:</span>{' '}
                <span className="text-gray-800 font-mono">staff123</span>
              </p>
            </div>
          </div>
        </div>

        <div className='px-10 pb-5'>
          <div className={`flex justify-center items-center border-2 border-red-500 rounded-lg p-5 gap-2`}>
            <CircleAlert className='text-red-500' size={20} />
            <div className='flex flex-col'>
              <p className='text-gray-700'>This process cannot be undone.</p>
            </div>
          </div>
          
        </div>


        <div className='flex gap-3 justify-center mt-5 pb-5'>
            <button
              onClick={() => {
                onClose();
              }}
              type="button"
              className="px-4 text-lg py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              No, Keep password.
            </button>

            <button
              className={`px-4 text-lg py-2 text-white rounded  bg-red-500 hover:bg-red-700`}
              onClick={handleConfirm}
            >
              Yes, Reset password!
            </button>
          </div>


        </div>
    </div>
  )
}

export default ResetPasswordModal