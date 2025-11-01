import React, { useEffect, useState } from "react";
import { FaStar, FaUsers, FaDollarSign } from "react-icons/fa";
import { GiHanger } from "react-icons/gi";
import { GrTag } from "react-icons/gr";
import { useForm } from "../../../context/FormContext";
import InputElement from "../../../components/features/CustomForm/InputElement";
import Loader from "../../../components/shared/Loader";
import { usePetsData } from "../../../layouts/MainLayout";
import { useParams } from "react-router";
import ServiceNotFound from "../../Error/ServiceNotFound";

const ServiceDetails = () => {
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [service, setService] = useState(null);

  const { serviceId } = useParams();
  const { formData, validateAllFields, isValid, resetForm } = useForm();
  const petServiceData = usePetsData();

  console.log("petServiceData", petServiceData);
  console.log("service:", service);

  const inputFieldsData = [
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Enter Name",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter Email",
    },
  ];

  // Handler function for the booking form
  const handleBooking = (e) => {
    e.preventDefault();
    if (validateAllFields()) {
      setTimeout(() => {
        setBookingSuccess(true);
        resetForm({ name: "", email: "" });
        e.target.reset();
      }, 500);
    }
  };

  useEffect(() => {
    resetForm({ name: "", email: "" });
    const foundService = petServiceData.find(
      (elm) => elm.serviceId.toString() === serviceId
    );
    setService(foundService);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {loading ? (
        <Loader setLoading={setLoading} />
      ) : !service ? (
        <ServiceNotFound />
      ) : (
        <div className="common-container bg-base-300 text-base-content py-20 md:py-25 lg:pt-35 lg:pb-50 mb-0 mx-auto  md:px-32 flex flex-col items-center space-y-8">
          {/* Main Service Details Card */}
          <div className="card w-full max-w-400 bg-base-100 shadow-xl rounded-2xl overflow-hidden">
            <div className="card-body bg-base-200 p-0 lg:flex-row lg:items-center">
              {/* Image Section */}
              <figure className="lg:w-1/2 h-155 shrink-0">
                <img
                  src={service.image}
                  alt={service.serviceName}
                  className="w-full h-full object-cover lg:rounded-l-2xl lg:rounded-r-none rounded-t-2xl"
                />
              </figure>

              {/* Details Section */}
              <div className="p-[2.4rem] lg:w-1/2 flex flex-col justify-between">
                <div>
                  <h2 className="card-title text-[3rem] font-quick-stand font-extrabold text-neutral mb-[0.8rem]">
                    {service.serviceName}
                  </h2>
                  <p className="text-[1.4rem] text-neutral opacity-60 mb-[1.6rem]">
                    {service.description}.
                  </p>

                  {/* Service Info - Icons & Badges */}
                  <div className="space-y-3 mb-[2.4rem] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    <div className="flex items-center justify-center w-max h-12 px-4 text-accent-content bg-accent rounded-full">
                      <GiHanger className="mr-2" />
                      <span className="font-medium">{service.category}</span>
                    </div>
                    <div className="flex items-center text-neutral-content w-max h-12 px-4 bg-neutral rounded-full">
                      <FaStar className="mr-2 text-secondary" />
                      <span className="font-medium">{service.rating}</span>
                    </div>
                    <div className="flex items-center bg-blue-400 w-max h-12 pr-4 rounded-full">
                      <FaUsers
                        size={30}
                        className="mr-2 text-cyan-500 bg-blue-500 p-2 rounded-full"
                      />
                      <span className={`font-medium text-blue-100`}>
                        {service.slotsAvailable} Slots Left
                      </span>
                    </div>
                    <div className="flex items-center text-gray-400 lg:col-span-3 bg-gray-100 rounded-full w-max pr-4 py-1">
                      <GrTag
                        size={30}
                        className="mr-2 text-pink-50 bg-gray-300 rounded-full p-2"
                      />
                      <span className="font-medium">
                        Provider: {service.providerName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Price Display */}
                <div className="flex items-center justify-between border-t border-base-200 pt-4 mt-4">
                  <FaDollarSign
                    size={35}
                    className="text-secondary bg-pink-300 rounded-full p-2 text-2xl mr-2"
                  />
                  <span className="text-[3.2rem] font-extrabold text-primary">
                    ${service.price}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form Card */}
          <div className="card w-full max-w-xl bg-base-100 shadow-xl rounded-2xl mt-18">
            <div className="card-body items-center text-center p-6">
              <h3 className="card-title text-[2.4rem] font-bold font-quick-stand text-purple-300 opacity-70 mb-[1.6rem]">
                Book This Service
              </h3>

              <form onSubmit={handleBooking} className="space-y-4 w-full">
                {inputFieldsData.map((inputField) => (
                  <InputElement
                    inputField={inputField}
                    isDisable={isValid}
                  />
                ))}
                {/* Book Now Button */}
                <button
                  type="submit"
                  className="btn btn-primary text-[2rem] w-full mt-6 rounded-full h-15"
                >
                  Book Now
                </button>
              </form>

              {/* Booking Success Message */}
              {bookingSuccess && (
                <div
                  role="alert"
                  className="alert alert-success mt-6 rounded-lg shadow-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="stroke-current shrink-0 h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-sm">
                    Booking for "<b>{formData.serviceName}</b>" successful for{" "}
                    <b>{formData.name}</b>!
                    <br />
                    Confirmation sent to {formData.email}.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ServiceDetails;
