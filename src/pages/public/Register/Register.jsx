import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import FormContent from "../../../components/features/CustomForm/FormContent";
import { useForm } from "../../../context/FormContext";
import SignInWithGoogleBtn from "../../../components/shared/SignInWithGoogleBtn";
import { useAuth } from "../../../context/AuthProvider";
import Loader from "../../../components/shared/Loader";

function Register() {
  const [loading, setLoading] = useState(true);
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
      name: "photoUrl",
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

  const navigate = useNavigate();
  const { formData, validateAllFields, resetForm } = useForm();
  const { createUser, updateUserProfile, user, setUser } =
    useAuth();

  const handleRegister = (event) => {
    event.preventDefault();
    if (validateAllFields()) {
      const { name, email, photoUrl, password } = formData;
      createUser(email, password)
        .then((userData) => {
          // console.log(userData);
          updateUserProfile(name, photoUrl).then(() => {
            setUser(userData.user)
            console.log(user);
          });
          navigate("/");
        })
        .catch((err) => {
          console.log("Create user error:", err);
        });
      console.log("validation completed", formData);
    }
  };

  useEffect(() => {
    resetForm({ name: "", email: "", photoUrl: "", password: "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <title>Register - Snowy Paws</title>
      {loading ? (
        <Loader time={0.4} setLoading={setLoading} />
      ) : (
        <div className="hero bg-base-200 lg:min-h-screen common-container">
          <div className="card px-4 py-8 bg-base-100 w-full max-w-xl shrink-0 shadow-lg">
            <h1 className="text-5xl text-base-content text-center font-bold opacity-70">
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
            <SignInWithGoogleBtn />
          </div>
        </div>
      )}
    </>
  );
}

export default Register;
