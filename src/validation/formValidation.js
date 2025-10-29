function capitalize(str) {
  if (!str) return ""; // handle empty string
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function validateNameField(name, value, setErrors) {
  let error = [];
  const regex1 = /^[A-Za-z\s]+$/;
  const regex2 = /^[A-Za-z\s]{6,}/;

  if (value === "") {
    error.push(`* ${capitalize(name)} is required`);
  } else {
    if (!regex1.test(value)) {
      error.push(`* Only contain letter and spaces`);
    }
    if (!regex2.test(value)) {
      error.push(`* Must be at least 6 characters`);
    }
  }

  if (error.length > 0) {
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
    return false;
  } else {
    setErrors((prev) => ({
      ...prev,
      [name]: [],
    }));
    return true;
  }
}

function validateEmailField(name, value, setErrors) {
  let error = [];
  const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (value === "") {
    error.push(`* ${capitalize(name)} is required`);
  } else {
    if (!regex.test(value)) {
      error.push(`* Please give a valid email address.`);
    }
  }

  if (error.length > 0) {
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
    return false;
  } else {
    setErrors((prev) => ({
      ...prev,
      [name]: [],
    }));
    return true;
  }
}

function validateURLField(name, value, setErrors) {
  let error = [];
  const regex = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]*)?$/;

  if (value === "") {
    error.push(`* ${capitalize(name)} is required`);
  } else {
    if (!regex.test(value)) {
      error.push(`* Please give a valid photo url`);
    }
  }

  if (error.length > 0) {
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
    return false;
  } else {
    setErrors((prev) => ({
      ...prev,
      [name]: [],
    }));
    return true;
  }
}

function validatePasswordField(name, value, setErrors) {
  let error = [];

  const checks = [
    {
      test: value === "",
      message: `* ${capitalize(name)} is required`,
    },
    {
      test: !/.{8,}/.test(value),
      message: "* At least 8 characters",
    },
    {
      test: !/[a-z]/.test(value),
      message: "* At least one lowercase letter",
    },
    {
      test: !/[A-Z]/.test(value),
      message: "* At least one uppercase letter",
    },
    {
      test: !/\d/.test(value),
      message: "* At least one number",
    },
    {
      test: !/[@$!%*?&(){}]/.test(value),
      message: "* At least one special character (@$!%*?&(){})",
    },
    {
      test: /[\s\u{1F600}-\u{1F6FF}]/u.test(value),
      message: "* Spaces, newlines, or emojis are not allowed",
    },
  ];

  checks.forEach(({ test, message }) => {
    if (test) error.push(message);
  });

  if (error.length > 0) {
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
    return false;
  } else {
    setErrors((prev) => ({
      ...prev,
      [name]: [],
    }));
    return true;
  }
}

export {
  validateNameField,
  validateEmailField,
  validatePasswordField,
  validateURLField,
};
