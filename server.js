const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// User Registration Route
app.post("/user", async (req, res) => {
  try {
    const { name, email, password, role} = req.body;
    
    const response = await axios.post(
      "https://thirdpartyapi.com/user/register",   // demo url
      { name, email, password, role },
      {
        headers: {
          "x-api-key": process.env.API_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

// User Login Route
app.post("/user/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const response = await axios.post(
      "https://thirdpartyapi.com/user/login",   // demo url
      { email, password },
      {
        headers: {
          "x-api-key": process.env.API_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
});

// User Profile Route
app.get("/user/profile/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    
    const response = await axios.get(
      `https://thirdpartyapi.com/user/${userId}`,   // demo url
      {
        headers: {
          "x-api-key": process.env.API_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch profile", error: error.message });
  }
});

// Aadhaar Verify Route
app.post("/verify-aadhaar", async (req, res) => {
  try {
    const { aadhaarNumber } = req.body;

    // Call to third-party API
    const response = await axios.post(
      "https://thirdpartyapi.com/ekyc/aadhaar",   // demo url
      { aadhaarNumber },
      {
        headers: {
          "x-api-key": process.env.API_KEY, // stored in .env
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Aadhaar verification failed", error: error.message });
  }
});

// PAN Verify Route
app.post("/verify-pan", async (req, res) => {
  try {
    const { panNumber } = req.body;

    const response = await axios.post(
      "https://thirdpartyapi.com/ekyc/pan",   // demo url
      { panNumber },
      {
        headers: {
          "x-api-key": process.env.API_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "PAN verification failed", error: error.message });
  }
});

// Digital Signature Verification Route
app.post("/verify-signature", async (req, res) => {
  try {
    const { signatureFile } = req.body; // Base64 or file link

    const response = await axios.post(
      "https://thirdpartyapi.com/ekyc/digital-signature",   // demo url
      { signatureFile },
      {
        headers: {
          "x-api-key": process.env.API_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Digital signature verification failed", error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
