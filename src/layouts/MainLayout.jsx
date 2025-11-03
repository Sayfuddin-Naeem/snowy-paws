import React, { createContext, useContext, useEffect, useState } from "react";
import Navbar from "../components/sections/Navbar/Navbar";
import { Outlet, useLoaderData } from "react-router";
import Footer from "../components/sections/Footer/Footer";
import Loader from "../components/shared/Loader";

// AOS animation import
import AOS from "aos";
import "aos/dist/aos.css";

const MainContext = createContext();

function MainLayout() {
  const [loading, setLoading] = useState(true);
  const petsData = useLoaderData();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      {loading ? (
        <Loader time={0.5} setLoading={setLoading} />
      ) : (
        <MainContext value={petsData}>
          <Navbar />

          {/* Page transition animation */}
          <main data-aos="fade-up" className="">
            <Outlet />
          </main>

          <Footer />
        </MainContext>
      )}
    </>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const usePetsData = () => useContext(MainContext);
export default MainLayout;
