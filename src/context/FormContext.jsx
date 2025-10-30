import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect,
} from "react";
import {
  validateEmailField,
  validateNameField,
  validatePasswordField,
  validateURLField,
} from "../validation/formValidation";
import debounce from "../utils/debounce";

const FormContext = createContext();

function FormProvider({ children }) {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isValid, setIsValid] = useState(false);

  //Individual field validation
  const validateField = (name, value) => {
    let valid = true;
    if (name === "name") valid = validateNameField(name, value, setErrors);
    else if (name === "email")
      valid = validateEmailField(name, value, setErrors);
    else if (name === "photoUrl")
      valid = validateURLField(name, value, setErrors);
    else if (name === "password")
      valid = validatePasswordField(name, value, setErrors);

    if(!valid)setIsValid(valid);
    return valid;
  };

  //Debounced validation for smoother UX
  const debouncedValidateRef = useRef(
    debounce((name, value) => {
      validateField(name, value);
    }, 300)
  );

  const updateField = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: "" }));

    if(touched[name]){
      debouncedValidateRef.current(name, value);
    }
  };

  const validateAllFields = () => {
    let allValid = true;
    for (const key in formData) {
      const value = formData[key];
      const fieldValid = validateField(key, value);
      if (!fieldValid) allValid = false;
    }
    setIsValid(allValid);
    return allValid;
  };

  const resetForm = (initData) => {
    setFormData(initData);
    setErrors(initData);
    setIsValid(false);
    setTouched({})
  };

  useEffect(() => {
    if (Object.keys(formData).length > 0 && !isValid) {
      validateAllFields();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData]);

  const formContextData = {
    errors,
    isValid,
    touched,
    formData,
    resetForm,
    updateField,
    validateField,
    validateAllFields,
  };

  return (
    <FormContext.Provider value={formContextData}>
      {children}
    </FormContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useForm = () => useContext(FormContext);
export default FormProvider;
