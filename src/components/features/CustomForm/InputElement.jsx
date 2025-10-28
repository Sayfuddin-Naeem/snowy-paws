import React, { useState } from "react";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";

function InputElement({ inputData, value, error }) {
  const [eyeOpen, setEyeOpen] = useState(true);

  const { name, label, type, placeholder } = inputData;
  const isPassword = type === "password";

  return (
    <div className="flex flex-col gap-2 relative">
      <label htmlFor={name} className="label">
        {label}
      </label>
      <input
        type={eyeOpen ? type : "text"}
        className={`common-input ${isPassword && 'pr-12'}`}
        id={name}
        name={name}
        value={value[name]}
        placeholder={placeholder}
      />

        <p className="text-error-content opacity-70 text-[1.4rem] ">{error[name]}</p>
      {isPassword && (
        <p
          className="absolute top-16 right-4 z-2 cursor-pointer"
          onClick={() => setEyeOpen((prev) => !prev)}
        >
          {eyeOpen ? <IoEyeOutline /> : <IoEyeOffOutline />}
        </p>
      )}
    </div>
  );
}

export default InputElement;
