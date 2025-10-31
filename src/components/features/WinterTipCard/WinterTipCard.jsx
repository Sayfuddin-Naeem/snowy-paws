import React from 'react';

function WinterTipCard({ tip }) {
  const { icon, title, description, bgColor } = tip;

  return (
    <div className={`card ${bgColor} text-base-content rounded-2xl shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl`}>
      <div className="card-body items-center text-center p-6">
        <div className="text-[6rem] mb-[1.6rem] leading-none">
          {icon}
        </div>
        <h3 className="card-title text-[2.4rem] font-bold mb-[0.8rem]">
          {title}
        </h3>
        <p className="text-[1.8rem] opacity-80">{description}</p>
      </div>
    </div>
  );
}

export default WinterTipCard;