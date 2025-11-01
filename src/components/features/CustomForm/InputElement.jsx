import React, { useState } from "react";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { useForm } from "../../../context/FormContext";

function InputElement({ inputField, isDisable = false }) {
  const [eyeOpen, setEyeOpen] = useState(true);

  const { formData, errors, updateField, touched } = useForm();

  const { name, label, type, placeholder } = inputField;
  const isPassword = type === "password";

  //   console.log("formData: ", formData, "errors:", errors);

  return (
    <div className="flex flex-col gap-2 relative">
      <label htmlFor={name} className="label">
        {label}
      </label>
      <input
        type={eyeOpen ? type : "text"}
        className={`common-input ${isPassword && "pr-12"}`}
        id={name}
        name={name}
        value={formData[name] || ""}
        placeholder={placeholder}
        disabled={isDisable}
        onChange={(e) => updateField(name, e.target.value)}
      />

      {touched[name] &&
        errors[name] &&
        errors[name].map((err, indx) => (
          <p
            key={indx + 1}
            className="text-error-content opacity-70 text-[1.2rem] "
          >
            {err}
          </p>
        ))}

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
