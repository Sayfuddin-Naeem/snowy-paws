import React from 'react';
import { FaStar } from 'react-icons/fa';
import { MdOutlineFavoriteBorder } from 'react-icons/md'; // Heart icon for "like"
import { Link } from 'react-router';

function ServiceCard({ service }) {
  const { serviceId, image, serviceName, rating, price, category } = service;

  return (
    <div className="card min-w-140 bg-base-100 shadow-xl rounded-2xl overflow-hidden group transition-all duration-300 hover:shadow-2xl">
      <div className="relative p-4 bg-base-200"> 

        <figure className="aspect-w-16 aspect-h-9 w-full h-120 overflow-hidden rounded-lg"> {/* For responsive image container */}
          <img
            src={image}
            alt={serviceName}
            className="w-full h-full object-cover rounded-lg transform transition-transform duration-300 group-hover:scale-105"
          />
        </figure>
      </div>

      {/* Card Body - Content Section */}
      <div className="card-body p-6 bg-base-100">
        {/* Category Badge & Like Button */}
        <div className="flex justify-between items-center mb-2">
          <div className="badge h-13 badge-accent text-[1.6rem] font-semibold px-4 py-3 rounded-full">
            {category}
          </div>
          <button className="btn btn-ghost btn-circle"> 
            <MdOutlineFavoriteBorder className='text-[2.4rem] text-error' />
          </button>
        </div>

        <h2 className="card-title text-3xl font-bold text-base-content leading-tight mb-4 min-h-16">
          {serviceName}
        </h2>

        {/* Price & Rating */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-[2.4rem] font-bold text-purple-400"> 
            ${price}
          </p>
          <div className="flex items-center gap-2 font-semibold"> {/* Rating */}
            <FaStar className="text-warning text-[2.4rem]" />
            <span className='text-[2rem] text-base-content font-semibold'>{rating}</span>
          </div>
        </div>

        <div className="card-actions justify-center">
          <Link to={`/services/${serviceId}`} className="w-full">
            <button className="btn btn-primary btn-xl w-full text-[2rem] font-semibold font-quick-stand transition-colors duration-300 hover:btn-secondary h-18">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;