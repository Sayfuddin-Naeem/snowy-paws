import React from "react";
import InputElement from "./InputElement";

function FormContent({ inputFieldsData, submitBtnName }) {
  return (
    <div className="card-body">
      <fieldset className="fieldset flex flex-col gap-4">
        {inputFieldsData.map((inputData, indx) => (
          <InputElement key={indx + 1} inputData={inputData} />
        ))}
        <button className="btn btn-xl btn-neutral h-18 mt-4 font-semibold text-[2rem] shadow-lg shadow-neutral-300">
          {submitBtnName}
        </button>
      </fieldset>
    </div>
  );
}

export default FormContent;
