import React from 'react';
import appError from "../../assets/images/App-Error.png"
import { Link } from 'react-router';

function ServiceNotFound() {
  return (
    <div className='common-container bg-bg-body flex flex-col justify-center items-center gap-6 py-32 text-center'>
      <figure>
        <img src={appError} alt="apps not found icon" className='w-100'/>
      </figure>
      <h2 className="text-dark-04 font-semibold text-[2.8rem] lg:text-[4.8rem]">
        OOPS!! SERVICE NOT FOUND
      </h2>
      <p className="text-base-content opacity-80 text-[2rem]">
        The Service you are requesting is not found on our system. Please try another service.
      </p>
      <Link to={'/services'}>
        <button className="btn-gradient cursor-pointer mt-12">Go Back</button>
      </Link>

    </div>
  )
}

export default ServiceNotFound;