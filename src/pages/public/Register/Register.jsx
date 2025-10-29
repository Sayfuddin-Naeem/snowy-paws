import React from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";
import FormContent from "../../../components/features/CustomForm/FormContent";
import { useForm } from "../../../context/FormContext";

function Register() {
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
    {
      name: "photo-url",
      label: "Photo URL",
      type: "text",
      placeholder: "Enter Photo URL",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "Enter Password",
    },
  ];

  const { validateAllFields } = useForm();
  const handleRegister = (event) => {
    event.preventDefault();
    if (validateAllFields()) {
      console.log("validation completed");
    }
  };

  return (
    <>
      <title>Register - Snowy Paws</title>
      <div className="hero bg-base-200 lg:min-h-screen common-container">
        <div className="card px-4 py-8 bg-base-100 w-full max-w-xl shrink-0 shadow-lg">
          <h1 className="text-5xl text-base-content text-center font-bold opacity-90">
            Register
          </h1>
          <form onSubmit={(e) => handleRegister(e)}>
            <FormContent
              inputFieldsData={inputFieldsData}
              submitBtnName={"Register"}
            />
            <div className="text-center text-[1.8rem]">
              You have an account?{" "}
              <Link
                to={"/login"}
                className="text-[1.8rem] underline text-secondary-content opacity-40"
              >
                Login
              </Link>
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
  );
}

export default Register;
