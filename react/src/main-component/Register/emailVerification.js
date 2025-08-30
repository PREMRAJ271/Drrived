import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const EmailVerification = ({ formData, handleChange, prevStep, nextStep }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOtpValidation = async () => {
    setError("");

    if (!formData.emailOtp?.trim()) {
      setError("OTP must not be empty.");
      return;
    }

    if (!/^\d{6}$/.test(formData.emailOtp)) {
      setError("OTP must be exactly 6 digits.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_URL}/otp/otp/validate/email`,
        {
          user_email: formData.email,
          otp: formData.emailOtp,
        }
      );

      if (response.data?.message === "Valid OTP") {
        toast.success("OTP validated successfully!");
        nextStep();
      }
    } catch (err) {
      console.error("OTP validation error:", err);

      const message =
        err?.response?.data?.error_message ||
        "Something went wrong. Please try again.";

      const toastId = "email-verify"
      toast.error(`Error: ${message}`, { toastId });
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (e) => {
    const { value } = e.target;
    if (/^\d*$/.test(value)) {
      handleChange({ target: { name: "emailOtp", value } });
      setError(""); // Clear error on typing
    }
  };

  return (
    <fieldset>
      <div className="login">
        {/* <h1 className="text-center">Register</h1> */}

        <div className="row">
          <div className="col-md-12 mb-3">
            <div className="form-group">
              <label className="input_title">Email Verification</label>
              <input
                type="text"
                name="emailOtp"
                placeholder="Enter OTP"
                value={formData.emailOtp || ""}
                onChange={handleOtpChange}
                className="form-control"
                maxLength={6}
              />
              {error && <small className="text-danger">{error}</small>}
            </div>
          </div>

          <div className="col-md-12 d-flex justify-content-center align-items-center gap-2 gap-sm-4">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={prevStep}
              disabled={loading}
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
              onClick={handleOtpValidation}
              disabled={loading}
            >
              <span className="btn_label" data-text="Next">
                {loading ? "Verifying..." : "Next"}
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

export default EmailVerification;
