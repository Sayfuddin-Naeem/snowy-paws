import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "../../context/AuthProvider";
import { useLocation, useNavigate } from "react-router";
import { toastError, toastPromise } from "../../utils/toastServices";

function SignInWithGoogleBtn() {
  const { signInWithGoogle, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGoogleSignIn = () => {
    setIsSubmitting(true);

    const googleSignInPromise = signInWithGoogle();

    toastPromise(googleSignInPromise, {
      loading: "Signing in with Google...",
      success: "Successfully signed in! 🎉",
      error: "Google sign-in failed",
    })
      .then((result) => {
        setUser(result.user);
        setTimeout(() => navigate(from), 500); // Navigate after short delay
      })
      .catch((err) => toastError(`Google Sign-In failed: ${err}`))
      .finally(() => setIsSubmitting(false));
  };

  return (
    <div className="flex flex-col justify-center items-center">
      <p className="uppercase font-semibold text-[1.8rem]">or</p>
      <button
        onClick={handleGoogleSignIn}
        disabled={isSubmitting}
        className="btn btn-xl border-base-300 h-15 mt-4 font-semibold text-[2rem] opacity-90 flex items-center justify-center gap-2"
      >
        <FcGoogle size={22} />
        {isSubmitting ? "Signing in..." : "Sign In With Google"}
      </button>
    </div>
  );
}

export default SignInWithGoogleBtn;
