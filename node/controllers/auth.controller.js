const express = require("express");
const router = express.Router();
const axios = require("axios");
const Register = require("../schemas/auth.scheme");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const requireAuth = require("../middlewares/auth");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const {
      user_type,
      first_name,
      last_name,
      password,
      user_email,
      user_phone,
      email_verified,
      phone_verified,
      email_communication,
      two_factor_auth,
      state,
      pincode,
      country_name,
      address,
    } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const ifVerified = async () => {
      const emailResponse = await axios.post(
        "https://api.drrived.com/dms/v1.0/exists/email",
        user_email
      );
      const phoneResponse = await axios.post(
        "https://api.drrived.com/dms/v1.0/exists/phone",
        user_phone
      );
      if (emailResponse.exists === true && phoneResponse.exists === true) {
        const newUser = new Register({
          user_type,
          first_name,
          last_name,
          password: hashedPassword,
          user_email,
          user_phone,
          email_verified,
          phone_verified,
          email_communication,
          two_factor_auth,
          state,
          pincode,
          country_name,
          address,
        });

        await newUser.save();
      }
    };
    const dmsResponse = await axios.post(
      "https://api.drrived.com/dms/v1.0/users",
      req.body,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    res.status(200).json({
      message: "User registered successfully",
      dmsResponse: dmsResponse.data,
    });
  } catch (err) {
    const errorResponse = {
      message: "Registration failed",
      error: err.message,
    };

    if (err.response) {
      errorResponse.dmsError = {
        status: err.response.status,
        code: err.response.data?.error_code,
        message: err.response.data?.error_message,
      };
    }

    res.status(err.response?.status || 500).json(errorResponse);
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { user_email, password } = req.body;

    const response = await axios.post(
      "https://api.drrived.com/iam/v1.0/auth/signin",
      { user_email, password },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    //Create JWT
    const token = jwt.sign(
      { userId: response.data._id || response.data.id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      data: response.data,
    });
  } catch (error) {
    console.error("Login Error:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      message: "Login failed",
      error: error.response?.data || error.message,
    });
  }
});

module.exports = router;
