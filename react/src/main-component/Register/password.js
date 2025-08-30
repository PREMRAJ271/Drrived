import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

const Password = ({ formData, handleChange, prevStep, nextStep }) => {
  const [formErrors, setFormErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const validate = () => {
    const errors = {};

    if (!formData.password?.trim()) {
      errors.password = "Password must not be empty.";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    if (!formData.confirmPassword?.trim()) {
      errors.confirmPassword = "Confirm Password must not be empty.";
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      toast.success("Passwords Matched!");
      nextStep();
    }
  };

  const handleFieldChange = (e) => {
    const { name } = e.target;
    handleChange(e);

    if (formErrors[name]) {
      setFormErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "",
      }));
    }
  };

  return (
    <fieldset>
      <div className="login">
        {/* <h1 className="text-center">Register</h1> */}
        <div className="row">
          {/* Password */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title" htmlFor="input_password">
                Password
              </label>
              <div className="position-relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="form-control"
                  value={formData.password || ""}
                  onChange={handleFieldChange}
                />

                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="password-show"
                >
                  <i
                    className={
                      showPassword
                        ? "fa-regular fa-eye"
                        : "fa-regular fa-eye-slash"
                    }
                  ></i>
                </button>
              </div>
              {formErrors.password && (
                <small className="text-danger">{formErrors.password}</small>
              )}
            </div>
          </div>

          {/* Confirm Password */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title" htmlFor="input_password">
                Confirm Password
              </label>
              <div className="position-relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  className="form-control"
                  value={formData.confirmPassword || ""}
                  onChange={handleFieldChange}
                />

                <button
                  type="button"
                  onClick={toggleConfirmPasswordVisibility}
                  className="password-show"
                >
                  <i
                    className={
                      showConfirmPassword
                        ? "fa-regular fa-eye"
                        : "fa-regular fa-eye-slash"
                    }
                  ></i>
                </button>
              </div>
              {formErrors.confirmPassword && (
                <small className="text-danger">
                  {formErrors.confirmPassword}
                </small>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="col-md-12 d-flex justify-content-center align-items-center gap-2 gap-sm-4">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={prevStep}
            >
              <span className="btn_label" data-text="Back">
                Back
              </span>
              <span className="btn_icon">
                <i className="fa-solid fa-arrow-left"></i>
              </span>
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleNext}
            >
              <span className="btn_label" data-text="Next">
                Next
              </span>
              <span className="btn_icon">
                <i className="fa-solid fa-arrow-right"></i>
              </span>
            </button>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </fieldset>
  );
};

export default Password;
