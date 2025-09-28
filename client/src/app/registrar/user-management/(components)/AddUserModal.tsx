import { NewUser } from '@/types/registrar'
import { TextField } from '@mui/material'
import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react'
import { v4 } from 'uuid'

type AddUserModalProps = {
  isOpen: boolean,
  onClose: () =>  void,
  onCreateUser: (formData: NewUser) => void;
}

const createInitialFormData = (): NewUser => ({
  id: v4(),
  username: '',
  firstName: '',
  lastName: '',
  fullName: '',
  office: '',
  password: '',
});


const AddUserModal = ({ isOpen, onClose, onCreateUser  }: AddUserModalProps) => {

  const [formData, setFormData] = useState<NewUser>(createInitialFormData());

  useEffect(() => {
    if (isOpen) {
      setFormData({
        ...createInitialFormData(),
        id: v4(),
      });
    }
  }, [isOpen]);



  useEffect(() => {
    const { firstName, lastName } = formData;

    if (firstName && lastName) {
      const firstLetter = firstName.trim().toLowerCase().charAt(0);
      const lastPart = lastName.trim().toLowerCase().replace(/\s+/g, '');
      const generatedUsername = `@${firstLetter}${lastPart}_psu`;

      setFormData(prev => ({
        ...prev,
        username: generatedUsername,
        fullName: `${firstName} ${lastName}`,
        password: 'staff123',
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        username: '',
        fullName: '',
        password: '',
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.firstName, formData.lastName]);



      
  const updateFormField = (name: string, value: string | number | null) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
    
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    updateFormField(e.target.name, e.target.value);
  }; 
  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onCreateUser(formData);
    onClose();
  };

  if(!isOpen) return null;

  return (
    <div className='fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20'>
      <div className='relative top-20 mx-auto shadow-lg rounded-2xl bg-gray-50 w-full max-w-xl pb-8'>
        <div className='col-span-2 bg-blue-800 p-5 rounded-t-xl'>
          <h1 className='text-xl font-semibold text-white'>CREATE NEW USER</h1>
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


            <div className='flex flex-col mt-5  p-5 bg-white border rounded-md'>
                <h1 className='text-lg mb-3 font-semibold'>
                  Generated Credentials
                </h1>

                <div className='flex'>
                  <p className='text-gray-800'>Username:&nbsp;
                    <span className='font-semibold text-gray-900'>
                      {formData.username}
                    </span>
                  </p>
                </div>
                <div className='flex'>
                  <p className='text-gray-800'>Password:&nbsp;
                    <span className='font-semibold text-gray-900'>
                      {formData.password}
                    </span>
                  </p>
                </div>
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
                ADD USER
              </button>
            </div>



          </div>
        </form>

      </div>


    </div>
  )
}

export default AddUserModal