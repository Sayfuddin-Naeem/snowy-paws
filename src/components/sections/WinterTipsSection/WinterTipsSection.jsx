import React, { use } from "react";
import WinterTipCard from "../../features/WinterTipCard/WinterTipCard";

function WinterTipsSection({ winterTipsData }) {
  const winterTipsInfo = use(winterTipsData);
  return (
    <section className="py-20 bg-base-100 text-base-content shadow rounded-2xl">
      <div className="mx-auto px-[1.6rem]">
        <h2 className="text-[4.8rem] font-extrabold font-quick-stand text-center text-purple-300 mb-[2.4rem]">
          Winter Care Tips for Pets
        </h2>
        <p className="text-[2rem] text-center text-base-content opacity-70 max-w-[76.8rem] mx-auto mb-[6.4rem]">
          Keep your furry friends safe and happy all season long with our expert
          advice.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {winterTipsInfo.map((tip) => (
            <WinterTipCard key={tip.id} tip={tip} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WinterTipsSection;
