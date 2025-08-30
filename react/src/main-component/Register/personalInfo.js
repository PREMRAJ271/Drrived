import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const PersonalInfo = ({ formData, handleChange, nextStep }) => {
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const checkEmailExists = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_URL}/otp/exists/email`,
        {
          user_email: formData.email,
        }
      );
      return response.data.data === true;
    } catch (error) {
      const toastId = "email-exist";
      toast.error(`Error: ${error.response.data.dmsError.message}`, {
        toastId,
      });
      return true;
    }
  };

  const checkPhoneExists = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_URL}/otp/exists/phone`,
        {
          user_phone: formData.phone,
        }
      );
      return response.data.data === true;
    } catch (error) {
      const toastId = "phone-exist";
      toast.error(`Error: ${error.response.data.dmsError.message}`, {
        toastId,
      });
      return true;
    }
  };

  const sendOtpToEmail = async () => {
    try {
      await axios.post(`${process.env.REACT_APP_URL}/otp/otp/email`, {
        user_email: formData.email,
      });
      toast.success("OTP sent to your email.");
      return true;
    } catch (error) {
      const toastId = "email-error";

      toast.error(`Error: ${error.response.data.dmsError.message}`, {
        toastId,
      });
      return false;
    }
  };

  const sendOtpToPhone = async () => {
    try {
      await axios.post(`${process.env.REACT_APP_URL}/otp/otp/phone`, {
        user_phone: formData.phone,
        resend: "0",
      });
      toast.success("OTP sent to your phone.");
      return true;
    } catch (error) {
      const toastId = "phone-error";
      toast.error(`Error: ${error.response.data.dmsError.message}`, {
        toastId,
      });
      return false;
    }
  };

  const handleNext = async () => {
    const newErrors = {};
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!formData.Fname?.trim()) newErrors.Fname = "First Name is required.";
    if (!formData.Lname?.trim()) newErrors.Lname = "Last Name is required.";
    if (!formData.email?.trim()) newErrors.email = "Email is required.";
    if (!formData.phone?.trim()) {
      newErrors.phone = "Phone is required.";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);

    const [emailExists, phoneExists] = await Promise.all([
      checkEmailExists(),
      checkPhoneExists(),
    ]);

    if (emailExists && phoneExists) {
      const toastId = "1";
      toast.error("Email and Phone already exist.", { toastId });
      setLoading(false);
      return;
    } else if (emailExists) {
      const toastId = "2";
      toast.error("Email already exists.", { toastId });
      setLoading(false);
      return;
    } else if (phoneExists) {
      const toastId = "3";
      toast.error("Phone already exists.", { toastId });
      setLoading(false);
      return;
    }

    const emailOtpSent = await sendOtpToEmail();
    const phoneOtpSent = await sendOtpToPhone();

    setLoading(false);

    if (!emailOtpSent && !phoneOtpSent) {
      toast.error("Failed to send both email and phone OTPs.");
    } else if (!emailOtpSent) {
      toast.error("Failed to send OTP to email.");
    } else if (!phoneOtpSent) {
      toast.error("Failed to send OTP to phone.");
    } else {
      nextStep();
    }
  };

  return (
    <fieldset>
      <div className="login">
        {/* <h1 className="text-center">Register</h1> */}
        <div className="row">
          {/* First Name */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title">First Name</label>
              <input
                type="text"
                name="Fname"
                maxLength={60}
                placeholder="First Name"
                value={formData.Fname}
                onChange={handleChange}
                className={`form-control ${errors.Fname ? "is-invalid" : ""}`}
              />
              {errors.Fname && (
                <div className="invalid-feedback">{errors.Fname}</div>
              )}
            </div>
          </div>

          {/* Last Name */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title">Last Name</label>
              <input
                type="text"
                name="Lname"
                maxLength={60}
                placeholder="Last Name"
                value={formData.Lname}
                onChange={handleChange}
                className={`form-control ${errors.Lname ? "is-invalid" : ""}`}
              />
              {errors.Lname && (
                <div className="invalid-feedback">{errors.Lname}</div>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title">Email</label>
              <input
                type="email"
                name="email"
                maxLength={100}
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>
          </div>

          {/* Phone */}
          <div className="col-md-12">
            <div className="form-group">
              <label className="input_title">Phone</label>
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    handleChange({ target: { name: "phone", value } });
                  }
                }}
                className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                maxLength={10}
              />
              {errors.phone && (
                <div className="invalid-feedback">{errors.phone}</div>
              )}
            </div>
          </div>

          {/* Next Button */}
          <div className="col-md-12 text-center">
            <button
              type="button"
              className="btn btn-primary next action-button"
              onClick={handleNext}
              disabled={loading}
            >
              <span className="btn_label" data-text="Next Step">
                {loading ? "Processing..." : "Next Step"}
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

export default PersonalInfo;
