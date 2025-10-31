import React from "react";
import Loader from "../../../components/shared/Loader";
import HeroSlider from "../../../components/sections/HeroSlider/HeroSlider";
import { useLoaderData } from "react-router";

function Home() {
  const sliderData = useLoaderData();
  return (
    <>
      <title>Home - Snowy Paws</title>
      <div className="common-container px-20 lg:px-32">
        <HeroSlider sliderData={sliderData} />
      </div>
    </>
  );
}

export default Home;
