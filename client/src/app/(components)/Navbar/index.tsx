import React from 'react'
import Image from 'next/image'

const Navbar = () => {
  return (
    <div className='flex items-center border-b-[16px] border-yellow-300 w-full bg-blue-800 py-2 justify-center'>
      <Image
        src="/logo/nav_img.png"
        alt="navimg"
        width={0}
        height={0}
        sizes="100vw"
        className="w-[1920px] h-auto" 
      />
    </div>
  )
}

export default Navbar
