import { NewUser, User } from '@/types/registrar';
import { TextField } from '@mui/material';
import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react'

type EditUserModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onEdit: (id: string, formData: Partial<NewUser>) => void;
  userDetails?: User;
}

const EditUserModal = ({ isOpen, onClose, onEdit, userDetails }: EditUserModalProps) => {

  const [formData, setFormData] = useState<Partial<NewUser>>({
    firstName: '',
    lastName: '',
    office: '',
  })

  useEffect(() => {
    if (userDetails) {
      setFormData({
        firstName: userDetails.firstName || '',
        lastName: userDetails.lastName|| '',
        office: userDetails.office || '',
      });
    }
  }, [userDetails]);
  
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (userDetails?.id) {
      onEdit(userDetails.id, formData);
    }
    onClose();
  };
  

  if(!isOpen) return null;

  return (
    <div className='fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20'>
      <div className='relative top-20 mx-auto shadow-lg rounded-2xl bg-gray-50 w-full max-w-xl pb-8'>
        <div className='col-span-2 bg-blue-800 p-5 rounded-t-xl'>
          <h1 className='text-xl font-semibold text-white'>EDIT USER INFO</h1>
        </div>

        <form onSubmit={handleSubmit} className='pt-5 px-5'>
          <div className='flex flex-col w-full'>

            <div className='my-2 flex gap-4'>
              
              <div className='w-1/2'>
                <label className="block text-lg font-medium text-gray-700 mb-1">First Name</label>
                <TextField
                  name="firstName"
                  className='bg-white'
                  placeholder="ex. Marsha"
                  value={formData.firstName}
                  onChange={handleChange}
                  autoComplete="off" 
                  size="small"
                  fullWidth
                  required
                />
              </div>
              
              <div className='w-1/2'>
                <label className="block text-lg font-medium text-gray-700 mb-1">Last Name</label>
                <TextField
                  name="lastName"
                  className='bg-white'
                  placeholder="ex. Mellow"
                  value={formData.lastName}
                  onChange={handleChange}
                  autoComplete="off" 
                  size="small"
                  fullWidth
                  required
                />
              </div>

            </div>

            <div className='my-2'>
              <label className="block text-lg font-medium text-gray-700 mb-1">Designated Office</label>
              <TextField
                name="office"
                className='bg-white'
                placeholder="Enter your office name"
                value={formData.office}
                onChange={handleChange}
                autoComplete="off" 
                size="small"
                fullWidth
                required
              />
            </div>



            <div className="flex gap-x-3 justify-center mt-5">
              <button className="py-2 px-4 bg-red-500 text-white font-semibold hover:bg-red-600 rounded-lg"
                onClick={onClose}
              >
                CANCEL
              </button>


              <button 
                type='submit'
                className="py-2 px-4 bg-blue-500 text-white font-semibold hover:bg-blue-600 rounded-lg"
              >
                SAVE
              </button>
            </div>



          </div>
        </form>

      </div>
      

    </div>
  )
}

export default EditUserModal