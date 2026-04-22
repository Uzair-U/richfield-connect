const campusValues = [
  "Braamfontein",
  "Pretoria",
  "Durban",
  "Cape Town",
];

export const signUpInitialValues = {
  fullName: "",
  studentNumber: "",
  campus: "",
  email: "",
  password: "",
  confirmPassword: "",
  interests: [],
  bio: "",
  acceptedTerms: false,
};

export const interestsOptions = [
  "Programming",
  "Design",
  "Data Science",
  "Networking",
  "Cybersecurity",
];

export function validateSignUpField(name, value, formData) {
  const trimmedValue = typeof value === "string" ? value.trim() : value;

  if (name === "fullName" && !trimmedValue) {
    return "Full Name is required.";
  }

  if (name === "studentNumber") {
    if (!trimmedValue) return "Student Number is required.";
    if (!/^\d+$/.test(trimmedValue)) return "Student Number must be numeric only.";
    if (trimmedValue.length < 6) return "Student Number must be at least 6 digits.";
  }

  if (name === "campus" && !campusValues.includes(trimmedValue)) {
    return "Please select a campus.";
  }

  if (name === "email") {
    if (!trimmedValue) return "Email Address is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) return "Enter a valid email address.";
  }

  if (name === "password") {
    if (!trimmedValue) return "Password is required.";
    if (trimmedValue.length < 8) return "Password must be at least 8 characters.";
  }

  if (name === "confirmPassword") {
    if (!trimmedValue) return "Please confirm your password.";
    if (trimmedValue !== formData.password) return "Passwords do not match.";
  }

  if (name === "interests" && formData.interests.length === 0) {
    return "Please select at least one interest.";
  }

  if (name === "bio") {
    if (!trimmedValue) return "Short Bio is required.";
    if (trimmedValue.length < 20) return "Short Bio must be at least 20 characters.";
  }

  if (name === "acceptedTerms" && !formData.acceptedTerms) {
    return "You must accept the terms and conditions.";
  }

  return "";
}

export function validateSignUpForm(formData) {
  const fieldsToValidate = [
    "fullName",
    "studentNumber",
    "campus",
    "email",
    "password",
    "confirmPassword",
    "interests",
    "bio",
    "acceptedTerms",
  ];

  const errors = {};

  fieldsToValidate.forEach((fieldName) => {
    const error = validateSignUpField(fieldName, formData[fieldName], formData);
    if (error) {
      errors[fieldName] = error;
    }
  });

  return errors;
}
