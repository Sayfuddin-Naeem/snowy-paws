import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import SignInWithGoogleBtn from "../../../components/shared/SignInWithGoogleBtn";
import FormContent from "../../../components/features/CustomForm/FormContent";
import { useForm } from "../../../context/FormContext";
import { useAuth } from "../../../context/AuthProvider";
import Loader from "../../../components/shared/Loader";

function Login() {
  const [loading, setLoading] = useState(true);
  const inputFieldsData = [
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter Email",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "Enter Password",
    },
  ];

  const { formData, validateAllFields, resetForm } = useForm();
  const { signIn, setUser, user } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (event) => {
    event.preventDefault();
    if (validateAllFields()) {
      const { email, password } = formData;
      signIn(email, password)
        .then((userData) => {
          setUser(userData.user);
          console.log("User Logged in", user);
          resetForm({});
          event.target.reset();
          navigate(from);
        })
        .catch((err) => {
          console.log("Logged In error:", err);
        });
    }
  };

  useEffect(() => {
    resetForm({ email: "", password: "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <title>Login - Snowy Paws</title>
      {loading ? (
        <Loader time={0.4} setLoading={setLoading} />
      ) : (
        <div className="hero bg-base-200 min-h-screen common-container">
          <div className="card px-4 py-8 bg-base-100 w-full max-w-xl shrink-0 shadow-lg">
            <h1 className="text-5xl text-base-content text-center font-bold opacity-70">
              Login
            </h1>
            <form onSubmit={(e) => handleLogin(e)}>
              <FormContent
                inputFieldsData={inputFieldsData}
                submitBtnName={"Login"}
                extraThings={
                  <Link
                    to={"/reset-password"}
                    className="text-[1.4rem] ml-8 underline text-secondary-content opacity-40"
                  >
                    Forgot Password?
                  </Link>
                }
              />
              <div className="text-center text-[1.8rem]">
                Don't have an account?{" "}
                <Link
                  to={"/register"}
                  className="text-[1.8rem] underline text-secondary-content opacity-40"
                >
                  Register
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

export default Login;
