import React from "react";
import InputElement from "./InputElement";
import { useForm } from "../../../context/FormContext";

function FormContent({
  inputFieldsData,
  submitBtnName,
  extraThings = <p></p>,
}) {
  const { isValid } = useForm();

  return (
    <div className="card-body">
      <fieldset className="fieldset flex flex-col gap-4">
        {inputFieldsData.map((inputField, indx) => (
          <InputElement key={indx + 1} inputField={inputField} />
        ))}

        {extraThings}

        <button
          type="submit"
          disabled={!isValid}
          className={`btn btn-xl h-18 mt-4 font-semibold text-[2rem] shadow-lg shadow-neutral-300 hover:shadow-xl transition-all duration-300 ${
            isValid
              ? "btn-neutral"
              : "btn-disabled opacity-80  cursor-not-allowed bg-gray-300"
          }`}
        >
          {submitBtnName}
        </button>
      </fieldset>
    </div>
  );
}

export default FormContent;
