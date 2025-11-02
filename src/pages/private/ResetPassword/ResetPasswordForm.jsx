import React from "react";
import InputElement from "../../../components/features/CustomForm/InputElement";
import { useForm } from "../../../context/FormContext";

function ResetPasswordForm({ handleFormSubmit, inputField, submitBtnText }) {
  const { isValid } = useForm();
  return (
    <form onSubmit={(e) => handleFormSubmit(e)} className="space-y-4">
      <InputElement key={1} inputField={inputField} />
      <button
        type="submit"
        disabled={!isValid}
        className={`relative left-26 btn btn-xl h-18 mt-4 font-semibold text-[2rem] shadow-lg shadow-neutral-300 hover:shadow-xl transition-all duration-300 ${
          isValid
            ? "btn-neutral"
            : "btn-disabled opacity-80  cursor-not-allowed bg-gray-300"
        }`}
      >
        {submitBtnText}
      </button>
    </form>
  );
}

export default ResetPasswordForm;
