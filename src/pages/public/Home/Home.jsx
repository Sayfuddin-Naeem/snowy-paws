import React from "react";
import Loader from "../../../components/shared/Loader";
import HeroSlider from "../../../components/sections/HeroSlider/HeroSlider";
import { useLoaderData } from "react-router";
import PetServices from "../../../components/sections/PetServices/PetServices";
import WinterTipsSection from "../../../components/sections/WinterTipsSection/WinterTipsSection";

function Home() {
  const { sliderData, winterTipsData } = useLoaderData();
  return (
    <>
      <title>Home - Snowy Paws</title>
      <div className="common-container px-20 lg:px-32 bg-base-200 text-base-content">
        <HeroSlider sliderData={sliderData} />
        <PetServices />
        <WinterTipsSection winterTipsData={winterTipsData} />
      </div>
    </>
  );
}

export default Home;
