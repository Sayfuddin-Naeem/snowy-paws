import React, { useState } from "react";
import { usePetsData } from "../../../layouts/MainLayout";
import PetServiceCards from "./PetServiceCards";
import Loader from "../../shared/Loader";

function PetServices() {
  const [loading, setLoading] = useState(true);
  const winterPetServices = usePetsData();
  // console.log(winterPetServices);
  return (
    <section className="py-16">
      <div className="mx-auto px-[1.6rem]">
        <h2 className="text-[2.8rem] md:text-[3.8rem] lg:text-[4.8rem] font-extrabold font-quick-stand text-center text-purple-300 mb-12">
          Popular Winter Care Services
        </h2>
        {loading ? (
          <Loader time={0.4} setLoading={setLoading} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 justify-items-center">
            <PetServiceCards winterPetServices={winterPetServices} />
          </div>
        )}
      </div>
    </section>
  );
}

export default PetServices;
