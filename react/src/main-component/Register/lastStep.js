import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'

const LastStep = ({ formData, handleChange, prevStep }) => {
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    const errors = {};

    if (!formData.address?.trim()) {
      errors.address = "Address must not be empty.";
    } else if (/^\s/.test(formData.address)) {
      errors.address = "Address must not start with a space.";
    } else if (formData.address.trim().length < 5) {
      errors.address = "Address must be at least 5 characters.";
    }

    if (!formData.pincode?.trim()) {
      errors.pincode = "Pincode must not be empty.";
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      errors.pincode = "Pincode must be 6 digits.";
    }

    if (!formData.state?.trim()) {
      errors.state = "State must not be empty.";
    } else if (/^\s/.test(formData.state)) {
      errors.state = "State must not start with a space.";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.state.trim())) {
      errors.state = "State must contain only letters.";
    }

    if (!formData.countryName?.trim()) {
      errors.countryName = "Country name must not be empty.";
    } else if (/^\s/.test(formData.countryName)) {
      errors.countryName = "Country name must not start with a space.";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.countryName.trim())) {
      errors.countryName = "Country name must contain only letters.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

const handleSubmit = async () => {
  if (!validateForm()) return;

  setLoading(true);
  try {
    const response = await axios.post(
      `${process.env.REACT_APP_URL}/auth/register`,
      {
        user_type: "subscriber",
        first_name: formData.Fname.trim(),
        last_name: formData.Lname.trim(),
        password: formData.password,
        user_email: formData.email.trim(),
        user_phone: formData.phone.trim(),
        email_verified: true,
        phone_verified: true,
        email_communication: true,
        two_factor_auth: true,
        state: formData.state.trim(),
        pincode: formData.pincode, 
        country_name: formData.countryName.trim(),
        address: formData.address.trim(),
      }
    );

    toast.success("Registration successful!");
    navigate("/login");
    console.log("Server response:", response.data);
  } catch (error) {
    console.error("Registration failed:", error);
    
    const toastId = "registration-error";
    
    if (error.response && error.response.data && error.response.data.message) {
      toast.error(`Error: ${error.response.data.dmsError.message}`, { toastId });
    } else {
      toast.error("Registration failed. Please try again.", { toastId });
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <fieldset>
      <div className="login">
        {/* <h1 className="text-center">Finish Registration</h1> */}
        <div className="row">
          {/* Address Field */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title">Address</label>
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={(e) => {
                  handleChange(e);
                  if (formErrors.address) {
                    setFormErrors({ ...formErrors, address: "" });
                  }
                }}
                className="form-control"
              />
              {formErrors.address && (
                <small className="text-danger">{formErrors.address}</small>
              )}
            </div>
          </div>

          {/* Pincode Field */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title">Pincode</label>
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value) && value.length <= 6) {
                    handleChange(e);
                    if (formErrors.pincode) {
                      setFormErrors({ ...formErrors, pincode: "" });
                    }
                  }
                }}
                className="form-control"
              />
              {formErrors.pincode && (
                <small className="text-danger">{formErrors.pincode}</small>
              )}
            </div>
          </div>

          {/* Country Name Field */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title">Country</label>
              <input
                type="text"
                name="countryName"
                placeholder="Country Name"
                value={formData.countryName}
                onChange={(e) => {
                  handleChange(e);
                  if (formErrors.countryName) {
                    setFormErrors({ ...formErrors, countryName: "" });
                  }
                }}
                className="form-control"
              />
              {formErrors.countryName && (
                <small className="text-danger">{formErrors.countryName}</small>
              )}
            </div>
          </div>

          {/* State Field */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title">State</label>
              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={(e) => {
                  handleChange(e);
                  if (formErrors.state) {
                    setFormErrors({ ...formErrors, state: "" });
                  }
                }}
                className="form-control"
              />
              {formErrors.state && (
                <small className="text-danger">{formErrors.state}</small>
              )}
            </div>
          </div>  

          <div className="col-md-12 d-flex justify-content-center align-items-center gap-2 gap-sm-4">
            <button
              type="button"
              className="btn btn-primary next action-button"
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
              className="btn btn-primary next action-button"
              onClick={handleSubmit}
              disabled={loading}
            >
              <span className="btn_label" data-text="Submit">
                Submit
              </span>
              <span className="btn_icon">
                <i className="fa-solid fa-arrow-right"></i>
              </span>
            </button>
          </div>
        </div>
      </div>
    </fieldset>
  );
};

export default LastStep;
