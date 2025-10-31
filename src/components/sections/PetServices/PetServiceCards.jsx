import React from "react";
import ServiceCard from "../../features/ServiceCard.jsx/ServiceCard";

function PetServiceCards({ winterPetServices }) {
  return (
    <>
      {winterPetServices.map((service) => (
        <ServiceCard key={service.serviceId} service={service} />
      ))}
    </>
  );
}

export default PetServiceCards;
