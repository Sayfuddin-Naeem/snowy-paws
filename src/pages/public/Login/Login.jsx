import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import SignInWithGoogleBtn from "../../../components/shared/SignInWithGoogleBtn";
import FormContent from "../../../components/features/CustomForm/FormContent";
import { useForm } from "../../../context/FormContext";
import { useAuth } from "../../../context/AuthProvider";
import Loader from "../../../components/shared/Loader";
import { toastWarning, toastPromise } from "../../../utils/toastServices";

// ✅ Animate.css
import "animate.css";

// ✅ React-Spring
import { useSpring, animated } from "@react-spring/web";

function Login() {
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorShake, setErrorShake] = useState(false);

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

  //React-Spring animation on load
  const formAnimation = useSpring({
    opacity: 1,
    transform: "translateY(0px)",
    from: { opacity: 0, transform: "translateY(60px)" },
    delay: 150,
  });

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!validateAllFields()) {
      setErrorShake(true);
      toastWarning("Please fill all fields correctly.");
      setTimeout(() => setErrorShake(false), 1000);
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
        resetForm({});
        event.target.reset();
        setTimeout(() => navigate(from), 800);
      })
      .catch(() => {
        // ✅ Shake animation for Firebase login failure
        setErrorShake(true);
        setTimeout(() => setErrorShake(false), 1000);
      })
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
          <animated.div
            style={formAnimation}
            className={`card px-4 py-8 bg-base-100 w-full max-w-xl shadow-lg ${
              errorShake ? "animate__animated animate__shakeX" : ""
            }`}
          >
            <h1 className="text-5xl text-base-content text-center font-bold opacity-70 mb-6 animate__animated animate__fadeInDown">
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

              <div className="text-center text-[1.8rem] mt-4 animate__animated animate__fadeInUp">
                Don't have an account?{" "}
                <Link
                  to={"/register"}
                  className="text-[1.8rem] underline text-secondary-content opacity-40"
                >
                  Register
                </Link>
              </div>
            </form>

            <div className="mt-4">
              <SignInWithGoogleBtn />
            </div>
          </animated.div>
        </div>
      )}
    </>
  );
}

export default Login;
