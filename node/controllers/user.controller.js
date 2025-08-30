const express = require("express");
const verifyToken = require("../middlewares/auth");
const router = express.Router();
const axios = require("axios");

router.get("/users/:user_id", verifyToken, async (req, res) => {
  try {
    const { user_id } = req.params;
    
    const response = await axios.get(
      `https://api.drrived.com/iam/v1.0/users/${user_id}`,
      {
        headers: { Content_Type: "application/json" },
      }
    );

    res.status(200).json({
      message: "Fetched user details",
      data: response.data,
    });
  } catch (error) {
    console.log("Error is:", error.message);
    res.status(500).json({ message: "Failed to fetch user details" });
  }
});

router.put("/users/:user_id", async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      user_email,
      user_phone,
      email_verified,
      status,
      password,
      address,
      country_name,
      two_factor_auth,
    } = req.body;

    const { user_id } = req.params;

    const response = await axios.put(
      `https://api.drrived.com/iam/v1.0/users/${user_id}`,
      {
        first_name,
        last_name,
        user_email,
        user_phone,
        email_verified,
        status,
        password,
        address,
        country_name,
        two_factor_auth,
      },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    res.status(200).json({
      message: "User data updated successfully",
      data: response.data,
    });
  } catch (error) {
    console.log("Error is:", error.message);
  }
});

router.put("/users/password", async (req, res) => {
  try {
    const { user_id, old_password, new_password } = req.body;

    const response = await axios.put(
      "https://api.drrived.com/iam/v1.0/users/password",
      { user_id, old_password, new_password },
      {
        headers: { content_Type: "application/json" },
      }
    );

    res.status(200).json({
      message: "Password updated successfully",
      data: response.data,
    });
  } catch (error) {
    console.log("Error is:", error.message);
  }
});

router.delete("/users/delete/user_id", async (req, res) => {
  try {
    const { user_id } = req.body;

    const response = await axios.post(
      "https://api.drrived.com/iam/v1.0/users/delete/user_id",
      { user_id },
      {
        headers: { content_Type: "application/json" },
      }
    );

    res.status(200).json({
      message: "User deleted successfully",
      data: response.data,
    });
  } catch (error) {
    console.log("Error is:", error.message);
  }
});

router.post("/users/states", async (req, res) => {
  try {
    const { user_id } = req.body;

    const response = await axios.post(
      "https://api.drrived.com/iam/v1.0/users/states",
      { user_id },
      {
        headers: { content_Type: "application/json" },
      }
    );

    res.status(200).json({
      message: "States",
      data: response.data,
    });
  } catch (error) {
    console.log("Error is:", error.message);
  }
});

module.exports = router;
