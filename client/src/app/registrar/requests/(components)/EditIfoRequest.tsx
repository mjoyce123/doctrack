import { AllRequest } from '@/types/registrar'
import React, { ChangeEvent, FormEvent, useState, useEffect } from 'react'

type EditIfoRequestProps = {
  isOpen: boolean;
  onClose: () => void;
  onEdit: (id: string, formData: Partial<AllRequest>) => void;
  reqeustInfo?: AllRequest;
}

const EditIfoRequest = ({ isOpen, onClose, onEdit, reqeustInfo }: EditIfoRequestProps) => {
  const [formData, setFormData] = useState<Partial<AllRequest>>({
    studentName: '',
    email: '',
  });

  useEffect(() => {
    if (reqeustInfo) {
      setFormData({
        studentName: reqeustInfo.studentName || '',
        email: reqeustInfo.email || '',
      });
    }
  }, [reqeustInfo]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (reqeustInfo?.id) {
      onEdit(reqeustInfo.id, formData);
    }
    onClose();
  };


  if (!isOpen) return null;

  const labelCssStyles = 'text-lg font-medium text-gray-700';
  const inputCssStyles = 'w-full text-lg p-2 border-gray-500 border-2 rounded';

  return (
    <div className='fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20'>
      <div className='relative top-20 mx-auto shadow-lg rounded-2xl bg-gray-50 w-full max-w-xl pb-8'>
        <div className='col-span-2 bg-blue-800 p-5 rounded-t-xl flex justify-between items-center'>
          <h1 className='text-xl font-semibold text-white'>Update Request Information</h1>
        </div>

        <form onSubmit={handleSubmit} className='pt-5 px-5'>
          <div className='flex flex-col w-full'>
              
            <div className='w-full'>
              <label htmlFor="studentName" className={labelCssStyles}>
                Student Name
              </label>
              <input
                type="text"
                name="studentName"  
                placeholder="Student name"
                onChange={handleChange}
                value={formData.studentName}
                className={inputCssStyles}
                autoComplete="off" 
                required
              />
            </div>

            <div className="flex gap-x-3 justify-center mt-10">
              <button
                type="button"
                className="py-2 px-4 text-lg bg-red-500 text-white hover:bg-red-600 rounded-lg"
                onClick={onClose}
              >
                CANCEL
              </button>

              <button 
                type='submit'
                className="py-2 px-4 text-lg bg-blue-500 text-white hover:bg-blue-600 rounded-lg"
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

export default EditIfoRequest
