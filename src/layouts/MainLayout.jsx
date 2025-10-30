import React, { createContext, useContext } from 'react'
import Navbar from '../components/sections/Navbar/Navbar';
import { Outlet, useLoaderData } from 'react-router';
import Footer from '../components/sections/Footer/Footer';

const MainContext = createContext();

function MainLayout() {
  const petsData = useLoaderData();
  return (
    <MainContext value={petsData}>
      <Navbar></Navbar>
      <main className=''>
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </MainContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const usePetsData = ()=> useContext(MainContext);

export default MainLayout;