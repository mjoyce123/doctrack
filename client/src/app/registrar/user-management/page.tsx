'use client'

import React, { useState } from 'react'
import BackSearch from './BackSearch'
import { useRouter } from 'next/navigation';
import { useCreateUserMutation, useGetAllNonAdminUserQuery, useResetPasswordMutation, useUpdateUserDetailsMutation } from '@/state/api';
import { NewUser, User } from '@/types/registrar';
import { PencilLineIcon, RotateCcwIcon } from 'lucide-react';
import AddUserModal from './(components)/AddUserModal';
import toast, { Toaster } from 'react-hot-toast';
import EditUserModal from './(components)/EditUserModal';
import { useAuth } from '@/app/hooks/useAuth';
import ResetPasswordModal from './(components)/ResetPasswordModal';

const UserMangement = () => {

  useAuth("/login");

  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const [userDetails, setUserDetails] = useState<User>();

  const { data: users, isLoading, isError } = useGetAllNonAdminUserQuery({search: searchTerm});

  const handleAddUserClick = () => {
    setIsAddUserModalOpen(true);
  }

  const handleResetClick = (userDetails: User) => {
    setUserDetails(userDetails);
    setIsResetModalOpen(true);
  }

  const handleEditUserClick = (userDetails: User) => {
    setUserDetails(userDetails);
    setIsEditUserModalOpen(true);
  }

  const [createUser] = useCreateUserMutation();

  const handleCreateUser = async (newUser: NewUser) => {
    try{

      await createUser(newUser).unwrap();
      // console.log("New", newUser);

      toast.success("User successfully create!");

    } catch(error){
      console.log("Error: ", error)
      toast.error("Failed to create user!");

    }
  }

  const [editUser] = useUpdateUserDetailsMutation();

  const handleEditUser = async (id: string, updatedUserDetails: Partial<NewUser>) => {
    try {

      await editUser({id, updatedUserDetails: updatedUserDetails}).unwrap();
      
      toast.success("User Updated!");

    } catch (error) {
      console.log('Error: ', error);
      toast.error("Failed to update User!");

    }
  }

  const [resetPassword] = useResetPasswordMutation();
  const handleResetPassword = async (id: string) => {
    try {
      await resetPassword({id}).unwrap();
      console.log("Password reset successfully!");
      toast.success("Password reset successfully!");
      setIsResetModalOpen(false); 
    } catch (error) {
      console.log('Error: ', error);
      toast.error("Failed to reset the password of the User!");

    }
  }



  if(isLoading) {
    return <div className='py-4'>Loading...</div>
  }

  if(isError && !users) {
    return (
      <div className='text-center text-red-500 py-4'>
        Failed to fetch Users info.
      </div>
    )
  }


  return (
    <div className='w-full p-5'>
      <Toaster position="top-right" reverseOrder={false} />
      <div className='w-full h-[80vh] bg-white rounded-md p-3 overflow-auto'>
        <BackSearch
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onBackClick={() => router.push('/registrar')}
          onAddUserClick={handleAddUserClick} />



          <table className="table-auto w-full border-collapse border border-gray-300 mt-4">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 p-2 text-left">Staff name</th>
                <th className="border border-gray-300 p-2 text-left">Office</th>
                <th className="border border-gray-300 p-2 text-left">Username</th>
                <th className="border border-gray-300 p-2 text-left">Role</th>
                <th className="border border-gray-300 p-2 text-left">Date added</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users && users.length > 0 ? (
                users.map((user: User) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 p-2">{user.fullName}</td>
                    <td className="border border-gray-300 p-2">{user.office}</td>
                    <td className="border border-gray-300 p-2">{user.username}</td>
                    <td className="border border-gray-300 p-2">{user.role}</td>
                    <td className="border border-gray-300 p-2">
                      {new Date(user.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </td>
                    <td className='border border-gray-300 p-2'>
                      <div className='flex justify-center items-center gap-x-3'>
                        <PencilLineIcon
                          className=' text-green-500 hover:text-green-700 cursor-pointer'
                          size={20}
                          onClick={() => handleEditUserClick(user)}
                        />
                        <RotateCcwIcon
                          className=' text-blue-500 hover:text-blue-700 cursor-pointer'
                          size={20}
                          onClick={() => handleResetClick(user)}
                        />
                      </div>
                    </td>
  
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="border border-gray-300 p-4 text-center text-gray-500">
                    No Users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
      </div>

      <AddUserModal isOpen={isAddUserModalOpen} onClose={() => setIsAddUserModalOpen(false)} onCreateUser={handleCreateUser} />
            
      <EditUserModal isOpen={isEditUserModalOpen} onClose={() => setIsEditUserModalOpen(false)} onEdit={handleEditUser} userDetails={userDetails} />


      <ResetPasswordModal isOpen={isResetModalOpen} onClose={() => setIsResetModalOpen(false)} userDetails={userDetails} onResetPassword={handleResetPassword}  />
    </div>    
  )
}

export default UserMangement