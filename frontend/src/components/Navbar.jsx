import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center mx-5 mt-5 text-gray-700'>
      <div>
        <h1 className='text-2xl font-bold'>GoTogether</h1>
      </div>
      <div className='flex gap-5 font-semibold'>
      <NavLink to='/home'>Home</NavLink>
      <NavLink to='/rides'>Ride</NavLink>
      </div>
      <div>
        <h1 className='text-xl font-semibold'>Profile</h1>
      </div>
      
    
    </div>
  )
}

export default Navbar
