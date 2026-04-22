import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/useAppContext";
import {
  interestsOptions,
  signUpInitialValues,
  validateSignUpField,
  validateSignUpForm,
} from "../utils/validation";
import ProfilePreview from "./ProfilePreview";

const campusOptions = ["Braamfontein", "Pretoria", "Durban", "Cape Town"];

function SignUpForm() {
  const { registerUser } = useAppContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(signUpInitialValues);
  const [errors, setErrors] = useState({});

  function handleInputChange(event) {
    const { name, value, type, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));

    // Quick cleanup: remove error as soon as field becomes valid.
    const nextForm = { ...formData, [name]: nextValue };
    const fieldError = validateSignUpField(name, nextValue, nextForm);

    setErrors((prev) => {
      if (!prev[name] || fieldError) {
        return { ...prev, [name]: fieldError };
      }

      const nextErrors = { ...prev };
      delete nextErrors[name];
      return nextErrors;
    });
  }

  function handleInterestToggle(event) {
    const { value, checked } = event.target;

    const nextInterests = checked
      ? [...formData.interests, value]
      : formData.interests.filter((interest) => interest !== value);

    const nextForm = { ...formData, interests: nextInterests };
    const fieldError = validateSignUpField("interests", nextInterests, nextForm);

    setFormData(nextForm);
    setErrors((prev) => ({ ...prev, interests: fieldError }));
  }

  function handleFieldBlur(event) {
    const { name, value, type, checked } = event.target;
    const currentValue = type === "checkbox" ? checked : value;
    const fieldError = validateSignUpField(name, currentValue, formData);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const allErrors = validateSignUpForm(formData);
    setErrors(allErrors);

    if (Object.keys(allErrors).length > 0) {
      return;
    }

    const userProfile = {
      fullName: formData.fullName.trim(),
      studentNumber: formData.studentNumber.trim(),
      campus: formData.campus,
      email: formData.email.trim(),
      password: formData.password,
      interests: formData.interests,
      bio: formData.bio.trim(),
      acceptedTerms: formData.acceptedTerms,
    };

    registerUser(userProfile);
    navigate("/profile");
  }

  return (
    <div className="signup-layout">
      <form className="panel signup-form" onSubmit={handleSubmit}>
        <h3>Student Registration</h3>

        <label htmlFor="fullName">Full Name</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          value={formData.fullName}
          onChange={handleInputChange}
          onBlur={handleFieldBlur}
        />
        {errors.fullName && <p className="error-text">{errors.fullName}</p>}

        <label htmlFor="studentNumber">Student Number</label>
        <input
          id="studentNumber"
          name="studentNumber"
          type="text"
          autoComplete="off"
          value={formData.studentNumber}
          onChange={handleInputChange}
          onBlur={handleFieldBlur}
        />
        {errors.studentNumber && <p className="error-text">{errors.studentNumber}</p>}

        <label htmlFor="campus">Campus</label>
        <select
          id="campus"
          name="campus"
          value={formData.campus}
          onChange={handleInputChange}
          onBlur={handleFieldBlur}
        >
          <option value="">Select a campus</option>
          {campusOptions.map((campus) => (
            <option key={campus} value={campus}>
              {campus}
            </option>
          ))}
        </select>
        {errors.campus && <p className="error-text">{errors.campus}</p>}

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleInputChange}
          onBlur={handleFieldBlur}
        />
        {errors.email && <p className="error-text">{errors.email}</p>}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          value={formData.password}
          onChange={handleInputChange}
          onBlur={handleFieldBlur}
        />
        {errors.password && <p className="error-text">{errors.password}</p>}

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          onBlur={handleFieldBlur}
        />
        {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}

        <fieldset className="interest-group">
          <legend>Interests</legend>
          {interestsOptions.map((interest) => (
            <label key={interest} className="check-row">
              <input
                type="checkbox"
                value={interest}
                checked={formData.interests.includes(interest)}
                onChange={handleInterestToggle}
                onBlur={() =>
                  setErrors((prev) => ({
                    ...prev,
                    interests: validateSignUpField("interests", formData.interests, formData),
                  }))
                }
              />
              {interest}
            </label>
          ))}
        </fieldset>
        {errors.interests && <p className="error-text">{errors.interests}</p>}

        <label htmlFor="bio">Short Bio</label>
        <textarea
          id="bio"
          name="bio"
          rows="4"
          autoComplete="off"
          value={formData.bio}
          onChange={handleInputChange}
          onBlur={handleFieldBlur}
        />
        {errors.bio && <p className="error-text">{errors.bio}</p>}

        <label className="check-row">
          <input
            type="checkbox"
            name="acceptedTerms"
            checked={formData.acceptedTerms}
            onChange={handleInputChange}
            onBlur={handleFieldBlur}
          />
          I agree to the terms and conditions.
        </label>
        {errors.acceptedTerms && <p className="error-text">{errors.acceptedTerms}</p>}

        <button type="submit" className="btn-primary">
          Register
        </button>
      </form>

      <ProfilePreview formData={formData} />
    </div>
  );
}

export default SignUpForm;
