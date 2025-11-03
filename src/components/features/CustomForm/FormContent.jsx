import React from "react";
import InputElement from "./InputElement";

function FormContent({
  inputFieldsData,
  submitBtnName,
  disabled,
  extraThings = <p></p>,
}) {

  return (
    <div className="card-body">
      <fieldset className="fieldset flex flex-col gap-4">
        {inputFieldsData.map((inputField, indx) => (
          <InputElement key={indx + 1} inputField={inputField} />
        ))}

        {extraThings}

        <button
          type="submit"
          disabled={disabled}
          className={`btn btn-xl h-18 mt-4 font-semibold text-[2rem] shadow-lg shadow-neutral-300 hover:shadow-xl transition-all duration-300 ${
            disabled
              ? "btn-disabled opacity-80  cursor-not-allowed bg-gray-300  animate-pulse"
              : "btn-neutral"
          }`}
        >
          {submitBtnName}
        </button>
      </fieldset>
    </div>
  );
}

export default FormContent;
