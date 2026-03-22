const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  role: {
    type: String,
    enum: ["user", "admin", "super_admin"],
    default: "user",
  },
  otp: String,
  otpExpiry: Date,
  refreshToken: String,
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);