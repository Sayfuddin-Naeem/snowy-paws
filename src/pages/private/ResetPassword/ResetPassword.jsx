import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../context/AuthProvider";
import { useForm } from "../../../context/FormContext";
import ResetPasswordForm from "./ResetPasswordForm";
import openEmailInbox from "../../../utils/openEmailInbox";
import Loader from "../../../components/shared/Loader";

function ResetPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState("send_link");
  const [oobCode, setOobCode] = useState(null);
  const [message, setMessage] = useState("");

  const { formData, validateAllFields, resetForm } = useForm();

  const {
    passwordResetEmail,
    checkResetLinkActionCode,
    confirmUserPasswordReset,
  } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const actionCode = params.get("oobCode");

    if (actionCode) {
      setOobCode(actionCode);

      checkResetLinkActionCode(actionCode)
        .then(() => setMode("reset_password"))
        .catch(() => setMessage("Invalid or expired reset link."));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const resetFormData =
      mode === "send_link" ? { email: formData?.email } : { password: "" };
    resetForm(resetFormData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  //Send reset link
  const handleSendLink = (e) => {
    e.preventDefault();
    if (validateAllFields()) {
      passwordResetEmail(formData?.email)
        .then(() => {
          setMessage("Reset link sent! Check your email.");
          openEmailInbox(formData.email);
        })
        .catch((err) => {
          setMessage(err.message);
        });
    }
  };

  //Confirm new password
  const handleResetPassword = (e) => {
    e.preventDefault();
    if (validateAllFields()) {
      confirmUserPasswordReset(oobCode, formData?.password)
        .then(() => {
          setMessage("Password updated! Redirecting to login...");
          setTimeout(() => navigate("/login"), 1500);
        })
        .catch((err) => {
          setMessage(err.message);
        });
    }
  };

  return (
    <>
      {mode === "send_link" ? (
        <title>Send Password Reset Email - Snowy Paws</title>
      ) : (
        <title>Reset Password - Snowy Paws</title>
      )}
      {loading ? (
        <Loader time={0.3} setLoading={setLoading} />
      ) : (
        <div className="hero bg-base-200 md:min-h-screen common-container">
          <div className="card px-4 py-8 bg-base-100 w-full max-w-xl shrink-0 shadow-lg">
            <h1 className="text-5xl text-base-content text-center font-bold opacity-70 mb-12">
              {mode === "send_link" ? "Reset Password" : "Set New Password"}
            </h1>

            {message && (
              <p className="text-center text-sm text-green-600 font-semibold mb-3">
                {message}
              </p>
            )}

            {mode === "send_link" && (
              <ResetPasswordForm
                handleFormSubmit={handleSendLink}
                inputField={{
                  name: "email",
                  label: "Email",
                  type: "email",
                  placeholder: "Enter Email",
                }}
                submitBtnText={"Send Reset Link"}
              />
            )}

            {mode === "reset_password" && (
              <ResetPasswordForm
                handleFormSubmit={handleResetPassword}
                inputField={{
                  name: "password",
                  label: "Password",
                  type: "password",
                  placeholder: "Enter Password",
                }}
                submitBtnText={"Reset Password"}
              />
            )}

            <button
              onClick={() => navigate("/login")}
              className="text-[1.4rem] mt-6 underline text-secondary-content opacity-40 cursor-pointer"
            >
              Go to Login page
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ResetPassword;
