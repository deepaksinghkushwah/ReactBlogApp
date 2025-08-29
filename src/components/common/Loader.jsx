import React from 'react'

const Loader = ({size}) => {
  return (
    <div className='flex justify-center items-center my-20'> 
    <div
      className="animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"
      style={{ width: size, height: size }}
    />
    </div>
  )
}

export default Loader