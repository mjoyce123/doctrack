import { ArrowLeft, PlusIcon, SearchIcon } from 'lucide-react';
import React from 'react'


type BackSearchProps = {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  onBackClick: () => void;
  onAddUserClick: () => void;
}

const BackSearch = ({ searchTerm, setSearchTerm, onBackClick, onAddUserClick }: BackSearchProps) => {
  return (
    <div className='w-full flex justify-between items-center mb-2'>

      <div className='flex gap-x-2 items-center'>
         <button className='p-2 hover:bg-blue-200 hover:rounded-full'
          onClick={onBackClick}
        >
          <ArrowLeft size={20}  />
        </button>
        <p className='text-xl font-semibold'>USER MANAGEMENT</p>
      </div>

      <div className='flex items-center gap-x-2'>
        <div className='flex items-center border-2 border-gray-200 rounded'>
          <SearchIcon className='w-5 h-5 text-gray-500 m-2'/>
          <input 
            className='w-full py-2 px-4 rounded bg-white'
            placeholder='Search...'
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <button className='bg-blue-800 rounded-md text-white px-4 py-2 font-semibold flex items-center gap-x-1'
          onClick={onAddUserClick}
        >
          <PlusIcon size={18} />
          Add user
        </button>
        
      </div>

    </div>  
  );
}

export default BackSearch