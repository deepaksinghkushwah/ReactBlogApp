import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='bg-blue-500 text-white p-4 flex gap-3'>      
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/blogs'>Blogs</Link>      
    </div>
  )
}

export default Header