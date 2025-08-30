import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const PhoneVerification = ({ formData, handleChange, prevStep, nextStep }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOtpChange = (e) => {
    const { value } = e.target;
    if (/^\d*$/.test(value) && value.length <= 6) {
      handleChange({ target: { name: "phoneOtp", value } });
      setError(""); // Clear error on change
    }
  };

  const handleOtpValidation = async () => {
    const otp = formData.phoneOtp?.trim();

    if (!otp) {
      setError("OTP field cannot be empty.");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${process.env.REACT_APP_URL}/otp/otp/validate/phone`, {
        user_phone: formData.phone,
        otp: otp
      });

      if (response.data?.message === "Valid OTP") {
        toast.success("OTP validated successfully!");
        nextStep();
      } else {
        const toastId = "OTP-error"
        toast.error("Invalid OTP", { toastId });
      }
    } catch (err) {
      const toastId = "phone-verify"
      toast.error("OTP validation failed. Please try again.", { toastId });
      console.error("OTP validation error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <fieldset>
      <div className="login">
        {/* <h1 className="text-center">Register</h1> */}
        <div className="row">
          <div className="col-md-12 mb-3">
            <div className="form-group">
              <label className="input_title">Mobile Verification</label>
              <input
                type="text"
                name="phoneOtp"
                placeholder="Enter OTP"
                value={formData.phoneOtp || ""}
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
              <span className="btn_label" data-text="Back">Back</span>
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

export default PhoneVerification;
