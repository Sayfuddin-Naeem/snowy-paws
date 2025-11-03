import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../context/AuthProvider";
import { useForm } from "../../../context/FormContext";
import ResetPasswordForm from "./ResetPasswordForm";
import openEmailInbox from "../../../utils/openEmailInbox";
import Loader from "../../../components/shared/Loader";
import { toastError, toastSuccess } from "../../../utils/toastServices";

function ResetPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState("send_link");
  const [oobCode, setOobCode] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
        .catch(() => toastError("Invalid or expired reset link."));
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
  const handleSendLink = async (e) => {
  e.preventDefault();
  if (!validateAllFields()) {
    toastError("Please enter a valid email.");
    return;
  }

  setIsSubmitting(true);
    try {
      await passwordResetEmail(formData?.email);
      toastSuccess("Reset link sent! Check your email. 📧");
      openEmailInbox(formData.email);
      resetForm({ email: "" });
    } catch (err) {
      toastError(err.message || "Failed to send reset link.");
    } finally {
      setIsSubmitting(false);
    }
};

  //Confirm new password
    const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!validateAllFields()) {
      toastError("Please enter a valid password.");
      return;
    }

    setIsSubmitting(true);
    try {
      await confirmUserPasswordReset(oobCode, formData?.password);
      toastSuccess("Password updated! Redirecting to login...");
      resetForm({ password: "" });
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      toastError(err.message || "Failed to reset password.");
    } finally {
      setIsSubmitting(false);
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

            {mode === "send_link" && (
              <ResetPasswordForm
                handleFormSubmit={handleSendLink}
                inputField={{
                  name: "email",
                  label: "Email",
                  type: "email",
                  placeholder: "Enter Email",
                }}
                submitBtnText={isSubmitting ? "Sending..." : "Send Reset Link"}
                disabled={isSubmitting}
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
                submitBtnText={isSubmitting ? "Resetting..." : "Reset Password"}
                disabled={isSubmitting}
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
