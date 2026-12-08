const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ---- MongoDB Connection ----
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hospital")
  .then(() => console.log("MongoDB connected..."))
  .catch(err => console.error("Connection error:", err));

// ... (your existing routes and logger) ...

// ---- Update the error handler at the bottom to catch Mongoose Validation Errors ----
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({ error: "Validation Failure", details: messages });
  }
  res.status(500).json({ error: "Something went wrong. Please try again later." });
});