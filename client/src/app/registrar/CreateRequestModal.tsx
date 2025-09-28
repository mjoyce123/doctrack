import { useGetMeQuery } from '@/state/api';
import { RequestItemFormData } from '@/types/registrar';
import { FormControl, MenuItem, Select, SelectChangeEvent } from '@mui/material';
import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { v4 } from 'uuid';

type CreateRequestModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (formData: RequestItemFormData) => void;
};

const requestType = [
  'Diploma',
  'OTR - Official Transcript of Records',
  'CAV - Certificate Authentification and Verification',
  'TOR - Transcript of Records',
  'COE - Certificate'
];


const CreateRequestModal = ({ isOpen, onClose, onCreate }: CreateRequestModalProps) => {

  const { data: userLoggedIn } = useGetMeQuery();

  const [formData, setFormData] = useState({
    id: v4(),
    request_type: '',
    student_name: '',
    trackingId: '',
    email: '',
    user_id: '',
  });

  useEffect(() => {
    if (isOpen && userLoggedIn?.user) {
      setFormData({
        id: v4(),
        request_type: '',
        student_name: '',
        trackingId: '',
        email: '',
        user_id: userLoggedIn.user.sub,
      });
    }
  }, [isOpen, userLoggedIn]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const updateFormField = <K extends keyof RequestItemFormData>(
    name: K,
    value: RequestItemFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };


  const handleSelectChange = (e: SelectChangeEvent<string | number>) => {
    updateFormField(
      e.target.name as keyof RequestItemFormData,
      String(e.target.value) // cast to string
    );
  };



  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onCreate(formData);
    onClose();
  };

  if (!isOpen) return null;

  const labelCssStyles = 'text-lg font-medium text-gray-700';
  const inputCssStyles = 'w-full text-lg p-2 border-gray-500 border-2 rounded';

  return (
    <div className='fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20'>
      <div className='relative top-20 mx-auto shadow-lg rounded-2xl bg-gray-50 w-full max-w-3xl pb-8'>
        <div className='col-span-2 bg-blue-800 p-5 rounded-t-xl flex justify-between items-center'>
          <h1 className='text-xl font-semibold text-white'>Create New Reqeust</h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-3 px-5">
          <div className="grid grid-cols-1 gap-2 gap-y-4">
            <div className="col-span-1">
              <label htmlFor="request_type" className={labelCssStyles}>
                Request Type
              </label>
              <FormControl fullWidth>
                <Select
                  name="request_type"
                  className="bg-white"
                  value={formData.request_type}
                  onChange={handleSelectChange}
                  displayEmpty
                  required
                >
                  <MenuItem value="">
                    <em>-- Select Request --</em>
                  </MenuItem>
                  {requestType.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>

            <div className="col-span-1">
              <label htmlFor="studentName" className={labelCssStyles}>
                Student Name
              </label>
              <input
                type="text"
                name="student_name"
                placeholder="Student name"
                onChange={handleChange}
                value={formData.student_name}
                className={inputCssStyles}
                autoComplete="off" 
                required
              />
            </div>
          </div>

          <div className="flex gap-3 justify-center mt-5">
            <button
              type="submit"
              className="px-4 py-2 text-lg bg-blue-500 text-white rounded hover:bg-blue-700"
            >
              SAVE
            </button>
            <button
              onClick={onClose}
              type="button"
              className="px-4 py-2 text-lg bg-gray-500 text-white rounded hover:bg-gray-700"
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRequestModal;
