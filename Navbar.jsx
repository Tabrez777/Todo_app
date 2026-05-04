import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className="flex justify-between bg-blue-950 text-white  ">
        <div className="logo">
          <span className='font-bold text-xl mx-4 '>iTask</span>
        </div>
        
        <ul className='flex gap-6 mx-8 p-4'>
          <li className='cursor-pointer hover:font-bold transition-all hover:text-amber-500'>Home</li>
          <li className='cursor-pointer hover:font-bold transition-all hover:text-amber-500 '>Your Tasks</li>
        </ul>
      </nav>
      
    </div>
  )
}

export default Navbar
