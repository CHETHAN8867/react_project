import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='bg-blue-400 flex gap-4 justify-between p-3 font-bold'>
        <h1>Nav bar</h1>
        <div className='flex gap-5'>
            <Link to={'/'} >Home</Link>
            <Link to={'/about'}>About</Link>
            <Link to={'/course'}>Course</Link>
            <Link to={'product'}>Product</Link>
        </div>

      
    </div>
  )
}

export default Navbar
