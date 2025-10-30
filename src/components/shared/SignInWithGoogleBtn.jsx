import React from "react";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "../../context/AuthProvider";
import { useLocation, useNavigate } from "react-router";
import Loader from "./Loader";

function SignInWithGoogleBtn() {
  const { signInWithGoogle, setLoading, loading, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleGoogleSignIn = () => {
    setLoading(true);
    signInWithGoogle()
      .then((result) => {
        setUser(result.user);
        navigate(from);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div className="flex flex-col justify-center items-center">
      <p className="uppercase font-semibold text-[1.8rem]">or</p>
      <button
        onClick={handleGoogleSignIn}
        className="btn btn-xl border-base-300 h-15 mt-4 font-semibold text-[2rem] opacity-90"
      >
        {loading && <Loader loaderSize="w-10" setLoading={setLoading} />}
        <FcGoogle size={22} className="mr-2" />
        Sign In With Google
      </button>
    </div>
  );
}

export default SignInWithGoogleBtn;
