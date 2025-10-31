import React from "react";
import { Link } from "react-router";
import errorImg from "../../assets/images/error-404.png";

function PageNotFound() {
  return (
    <>
      <title>404 Page Not Found - Snowy Paws</title>
      <div className="min-h-screen flex flex-col justify-center items-center gap-6 px-4 py-12 text-center bg-base-200 text-base-content">
        <figure className="max-w-xl w-full"> 
          <img
            src={errorImg}
            alt="Error 404 - Page Not Found"
            className="w-full h-auto mx-auto"
          />
        </figure>
        <h2 className="text-[2.25rem] md:text-[4rem] font-extrabold text-primary">
          Oops, page not found!
        </h2>
        <p className="text-lg md:text-xl text-base-content opacity-70 max-w-2xl mx-auto">
          Sorry, the page you're looking for might have been removed, renamed, or is
          temporarily unavailable.
        </p>
        <div className="flex flex-col md:flex-row gap-4 mt-6"> 
          <Link to={"/"}>
            <button className="btn btn-primary btn-xl px-8"> 
              Back to Home
            </button>
          </Link>
          <Link to={"/services"}>
            <button className="btn btn-secondary btn-xl px-8">
              Explore Services
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default PageNotFound;