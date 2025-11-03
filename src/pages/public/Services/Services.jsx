import React, { useState } from "react";
import { usePetsData } from "../../../layouts/MainLayout";
import PetServiceCards from "../../../components/sections/PetServices/PetServiceCards";
import Loader from "../../../components/shared/Loader";

function Services() {
  const [loading, setLoading] = useState(true);
  const winterPetServices = usePetsData();
  return (
    <>
      <title>Services - Snowy Paws</title>
      <section className="common-container px-20 md:px-25 lg:px-32 pt-20 pb-16 md:py-20 lg:py-48">
      <div className="mx-auto px-4">
        <h2 className="text-[2.8rem] md:text-[3.8rem] lg:text-[4.8rem] font-extrabold font-quick-stand text-center text-purple-300 mb-12">
          Our All Winter Care Services
        </h2>
        {loading ? (
          <Loader setLoading={setLoading} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 justify-items-center">
            <PetServiceCards winterPetServices={winterPetServices} />
          </div>
        )}
      </div>
    </section>
    </>
  );
}

export default Services;
