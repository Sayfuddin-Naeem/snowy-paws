import React from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";

function Register() {
  return (
    <>
      <title>Register - Snowy Paws</title>
      <div className="hero bg-base-200 min-h-screen px-7 lg:py-32">
          <div className="card px-4 py-8 bg-base-100 w-full max-w-xl shrink-0 shadow-2xl">
            <h1 className="text-5xl text-base-content text-center font-bold opacity-90">Register</h1>
            <form >
              <div className="card-body">
                <fieldset className="fieldset flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <label for="name" className="label">Name</label>
                    <input type="text" className="common-input" id="name" name="name" placeholder="Enter Name" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label for="email" className="label">Email</label>
                    <input type="email" className="common-input" id="email" name="email" placeholder="Enter Email" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label for="photo-url" className="label">Photo URL</label>
                    <input type="text" className="common-input" id="photo-url" name="photo-url" placeholder="Enter Photo URL" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label for="password" className="label">Password</label>
                    <input type="password" name="password" id="password" className="common-input" placeholder="Enter Password" />
                  </div>
                  <button className="btn btn-xl btn-neutral h-18 mt-4 font-semibold text-[2rem] shadow-lg shadow-neutral-300">
                    Register
                  </button>
                </fieldset>
              </div>
              <div className="text-center text-[1.8rem]">
                You have an account? <Link to={'/login'} className="text-[1.8rem] underline text-secondary-content opacity-40">Login</Link>
              </div>
            </form>
            <div className="flex flex-col justify-center items-center">
              <p className="uppercase font-semibold text-[1.8rem]">or</p>
              <button className="btn btn-xl border-base-300 h-15 mt-4 font-semibold text-[2rem] opacity-90">
                <FcGoogle size={22} className="mr-2" />
                Sign In With Google
              </button>
            </div>
          </div>
      </div>
    </>
  )
}

export default Register;
