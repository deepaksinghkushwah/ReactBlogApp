import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Outlet } from 'react-router-dom'
const MainLayout = () => {
  return (
    <>
      <Header />
      <div className='text-start h-[75vh] pb-10 px-4 overflow-auto border shadow rounded-b-2xl'>
        <Outlet />
      </div>
      <Footer />
    </>
  )
}

export default MainLayout