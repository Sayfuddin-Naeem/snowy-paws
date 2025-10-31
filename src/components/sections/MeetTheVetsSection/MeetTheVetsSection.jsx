import React, { use } from "react";
import VetCard from "../../features/VetCard/VetCard";

function MeetTheVetsSection({ expertVetsData }) {
  const expertVetsInfo = use(expertVetsData);
  return (
    <section className="py-20 mt-20 md:mt-30 lg:mt-40 bg-base-300 text-base-content rounded-2xl">
      {" "}
      <div className="mx-auto px-[1.6rem]">
        <h2 className="text-[4.8rem] font-extrabold font-quick-stand text-center text-pink-300 mb-[2.4rem]">
          Meet Our Expert Vets
        </h2>
        <p className="text-[2rem] text-center text-base-content opacity-70 max-w-[76.8rem] mx-auto mb-[6.4rem]">
          Our dedicated team of veterinary professionals is here to ensure your
          pets receive the best care.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {expertVetsInfo.map((vet) => (
            <VetCard key={vet.id} vet={vet} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MeetTheVetsSection;
