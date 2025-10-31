import React from "react";

function VetCard({ vet }) {
  const { image, name, specialty } = vet;

  return (
    <div className="card bg-base-100 shadow-xl rounded-2xl overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      <figure className="relative h-64 w-full">
        {" "}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-30"></div>{" "}
      </figure>
      <div className="card-body items-center text-center p-[2.4rem] bg-base-100">
        <h3 className="card-title text-3xl font-bold text-base-content leading-tight mb-1">
          {name}
        </h3>
        <p className="text-xl text-purple-300 font-semibold">{specialty}</p>
      </div>
    </div>
  );
}

export default VetCard;
