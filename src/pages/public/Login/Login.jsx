import React from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";

function Login() {
  return (
    <>
      <title>Login - Snowy Paws</title>
      <div className="hero bg-base-200 min-h-screen common-container">
          <div className="card px-4 py-8 bg-base-100 w-full max-w-xl shrink-0 shadow-2xl">
            <h1 className="text-5xl text-base-content text-center font-bold opacity-90">Login</h1>
            <form >
              <div className="card-body">
                <fieldset className="fieldset flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="label">Email</label>
                    <input type="email" className="common-input" id="email" name="email" placeholder="Enter Email" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="password" className="label">Password</label>
                    <input type="password" name="password" id="password" className="common-input" placeholder="Enter Password" />
                  </div>
                  <div>
                    <a className="link link-hover text-secondary-content opacity-50">Forgot password?</a>
                  </div>
                  <button className="btn btn-xl btn-neutral h-18 mt-4 font-semibold text-[2rem] shadow-lg shadow-neutral-300">Login</button>
                </fieldset>
              </div>
              <div className="text-center text-[1.8rem]">
                Don't have an account? <Link to={'/register'} className="text-[1.8rem] underline text-secondary-content opacity-40">Register</Link>
              </div>
            </form>
            <div className="flex flex-col gap-2 justify-center items-center">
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

export default Login;
