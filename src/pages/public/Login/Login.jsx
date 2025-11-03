import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import SignInWithGoogleBtn from "../../../components/shared/SignInWithGoogleBtn";

import FormContent from "../../../components/features/CustomForm/FormContent";
import { useForm } from "../../../context/FormContext";
import { useAuth } from "../../../context/AuthProvider";
import Loader from "../../../components/shared/Loader";
import { toastWarning, toastPromise } from "../../../utils/toastServices";

function Login() {
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
  const { signIn, setUser } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!validateAllFields()) {
      toastWarning("Please fill all fields correctly.");
      return;
    }

    setIsSubmitting(true);
    const { email, password } = formData;

    const loginPromise = signIn(email, password);

    toastPromise(loginPromise, {
      loading: "Logging in...",
      success: "Successfully logged in! 🎉",
      error: "Invalid credentials!",
    })
      .then((userData) => {
        setUser(userData.user);

        // Reset form
        resetForm({});
        event.target.reset();

        setTimeout(() => navigate(from), 800);
      })
      .catch((err) => console.error("Login failed:", err))
      .finally(() => setIsSubmitting(false));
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
                submitBtnName={isSubmitting ? "Logging in..." : "Login"}
                disabled={isSubmitting}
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
