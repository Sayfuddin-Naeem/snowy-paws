import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import FormContent from "../../../components/features/CustomForm/FormContent";
import { useForm } from "../../../context/FormContext";
import SignInWithGoogleBtn from "../../../components/shared/SignInWithGoogleBtn";
import { useAuth } from "../../../context/AuthProvider";
import Loader from "../../../components/shared/Loader";
import { toastWarning, toastPromise } from "../../../utils/toastServices";

// ✅ Animate.css
import "animate.css";

// ✅ React-Spring
import { useSpring, animated } from "@react-spring/web";

function Register() {
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorShake, setErrorShake] = useState(false);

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
      placeholder: "Profile Picture URL",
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
  const { createUser, updateUserProfile, setUser } = useAuth();

  // ✅ Spring animation
  const formAnimation = useSpring({
    opacity: 1,
    transform: "translateY(0px)",
    from: { opacity: 0, transform: "translateY(60px)" },
    delay: 120,
  });

  const handleRegister = async (event) => {
    event.preventDefault();

    if (!validateAllFields()) {
      setErrorShake(true);
      toastWarning("Please fill all fields correctly.");
      setTimeout(() => setErrorShake(false), 900);
      return;
    }

    setIsSubmitting(true);

    const { name, email, photoUrl, password } = formData;

    const registerPromise = createUser(email, password);

    toastPromise(registerPromise, {
      loading: "Creating account...",
      success: "Account created successfully! 🎉",
      error: "Failed to register!",
    })
      .then(async (userData) => {
        await updateUserProfile(name, photoUrl);
        setUser(userData.user);

        resetForm({});
        event.target.reset();

        setTimeout(() => navigate("/"), 900);
      })
      .catch(() => {
        //Shake animation on registration error
        setErrorShake(true);
        setTimeout(() => setErrorShake(false), 900);
      })
      .finally(() => setIsSubmitting(false));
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
          <animated.div
            style={formAnimation}
            className={`card px-4 py-8 bg-base-100 w-full max-w-xl shadow-lg ${
              errorShake ? "animate__animated animate__shakeX" : ""
            }`}
          >
            <h1 className="text-5xl text-base-content text-center font-bold opacity-70 mb-6 animate__animated animate__fadeInDown">
              Register
            </h1>

            <form onSubmit={handleRegister}>
              <FormContent
                inputFieldsData={inputFieldsData}
                submitBtnName={isSubmitting ? "Registering..." : "Register"}
                disabled={isSubmitting}
              />
              <div className="text-center text-[1.8rem] mt-3 animate__animated animate__fadeInUp">
                Already have an account?{" "}
                <Link
                  to={"/login"}
                  className="text-[1.8rem] underline text-secondary-content opacity-50"
                >
                  Login
                </Link>
              </div>
            </form>

            <div className="mt-5 animate__animated animate__fadeInUp">
              <SignInWithGoogleBtn />
            </div>
          </animated.div>
        </div>
      )}
    </>
  );
}

export default Register;
