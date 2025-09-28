import { ArrowLeft, SearchIcon } from 'lucide-react';
import React from 'react'


type BackSearchProps = {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  onBackClick: () => void;
}

const BackSearch = ({ searchTerm, setSearchTerm, onBackClick }: BackSearchProps) => {
  return (
    <div className='w-full flex justify-between items-center mb-2'>

      <div className='flex gap-x-2 items-center'>
         <button className='p-2 hover:bg-blue-200 hover:rounded-full'
          onClick={onBackClick}
        >
          <ArrowLeft size={20}  />
        </button>
        <p className='text-xl font-semibold'>REQUEST</p>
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
        
      </div>

    </div>  
  );
}

export default BackSearch