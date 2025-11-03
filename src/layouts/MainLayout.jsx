import React, { createContext, useContext, useState } from "react";
import Navbar from "../components/sections/Navbar/Navbar";
import { Outlet, useLoaderData } from "react-router";
import Footer from "../components/sections/Footer/Footer";
import Loader from "../components/shared/Loader";

const MainContext = createContext();

function MainLayout() {
  const [loading, setLoading] = useState(true);
  const petsData = useLoaderData();
  return (
    <>
      {loading ? (
        <Loader time={0.5} setLoading={setLoading} />
      ) : (
        <MainContext value={petsData}>
          <Navbar></Navbar>
          <main className="">
            <Outlet></Outlet>
          </main>
          <Footer></Footer>
        </MainContext>
      )}
    </>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const usePetsData = () => useContext(MainContext);

export default MainLayout;
