import React from 'react'
import Navbar from '../components/sections/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/sections/Footer/Footer';

function MainLayout() {
  return (
    <>
      <Navbar></Navbar>
      <main className=''>
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </>
  )
}

export default MainLayout;