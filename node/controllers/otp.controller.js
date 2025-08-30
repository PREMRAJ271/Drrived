const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/exists/email", async (req, res) => {
  try {
    const { user_email } = req.body;

    const response = await axios.post(
      "https://api.drrived.com/iam/v1.0/exists/email",
      { user_email },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    res.status(200).json({
      data: response.data.exists
    });
  } catch (error) {
    console.log("Error is:", error)
  }
});

router.post("/otp/email", async (req, res) => {
  try {
    const { user_email } = req.body;

    const response = await axios.post(
      "https://api.drrived.com/iam/v1.0/otp/email",
      { user_email },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    res.status(200).json({
      message: "OTP sent successfully",
      data: response.data
    });
  } catch (error) {
    console.log("Error is:", error);
  }
});

router.post("/otp/validate/email", async (req, res) => {
  try {
    const { user_email, otp } = req.body;

    const response = await axios.post(
      "https://api.drrived.com/iam/v1.0/otp/validate/email",
      { user_email, otp },
      {
        header: { "Content-Type": "application/json" }
      }
    );

    res.status(200).json({
      message: "Valid OTP",
      data: response.data
    });
  } catch (error) {
    
    const status = error.response?.status || 500;
    const message = error.response?.data?.error_message || "OTP validation failed.";

    console.error("Error is:", message);

    res.status(status).json({
      error_message: message,
    });
  }
});

router.post("/exists/phone", async (req, res) => {
  try {
    const { user_phone } = req.body;

    const response = await axios.post(
      "https://api.drrived.com/iam/v1.0/exists/phone",
      { user_phone },
      {
        header: { "Content-Type": "application/json" }
      }
    );

    res.status(200).json({
      data: response.data.exists
    });
  } catch (error) {
    console.log("Error is:", error);
  }
});

router.post("/otp/phone", async (req, res) => {
  try {
    const { user_phone, resend } = req.body;

    const response = await axios.post(
      "https://api.drrived.com/iam/v1.0/otp/phone",
      { user_phone, resend },
      {
        header: { "Content-Type": "application/json" }
      }
    );

    res.status(200).json({
      message: "OTP sent successfully",
      data: response.data
    });
  } catch (error) {
    console.log("Error is:", error);
  }
});

router.post("/otp/validate/phone", async (req, res) => {
  try {
    const { user_phone, otp } = req.body;

    const response = await axios.post(
      "https://api.drrived.com/iam/v1.0/otp/validate/phone",
      {user_phone, otp },
      {
        headers: { "Content-Type": "application/json" }
      }
    );

    res.status(200).json({
      message: "Valid OTP",
      data: response.data
    });
  } catch (error) {
    console.log("Error is:", error.message);
  }
});

router.get("/otp/reset-password", async (req, res) => {
    try {
        const { user_id } = req.body;

        const response = await axios.post(
            "https://api.drrived.com/iam/v1.0/otp/reset-password",
            { user_id },
            {
                headers: { "content_Type": "application/json" }
            }
        );

        res.status(200).json({
            message: "Valid OTP",
            data: response.data
        });
    } catch (error) {
        console.log("Error is:", error.message);
    }
});

router.post("/otp/request/resetLink", async (req, res) => {
  try {
    const { email } = req.body;

    const response = await axios.post(
      `https://api.drrived.com/iam/v1.0/otp/request/resetLink?email=${encodeURIComponent(email)}`,
      {}, // no body
      {
        headers: { "Content-Type": "application/json" }
      }
    );

    res.status(200).json({
      message: "Reset Link sent successfully",
      data: response.data
    });

  } catch (error) {
    console.error("Error is:", error.response?.data);
    res.status(500).json({
      error: error.response?.data
    });
  }
});

module.exports = router;