import User from "../models/user.model.js";
import Otp from "../models/otp.model.js";
import { generateOtp } from "../utils/generateOtp.js";
import { generateToken } from "../utils/jwt.js";
import { sendSMS } from "../utils/twilio.js";

// REGISTER USER
export const register = async (req, res, next) => {
  try {
    const { name, email, phone } = req.body;

    const existing = await User.findOne({ phone });
    if (existing) return res.status(409).json({ message: "User already exists" });

    const user = await User.create({ name, email, phone });

    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, name: user.name, phone: user.phone }
    });
  } catch (error) {
    next(error);
  }
};

// SEND OTP
export const sendOtp = async (req, res, next) => {
  try {
    const { phone } = req.body;

    const user = await User.findOne({ phone });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otpCode = generateOtp();

    await Otp.create({
      phone,
      otp: otpCode,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    });

    const smsStatus = await sendSMS(phone, `Your OTP is ${otpCode}. It is valid for 5 minutes.`);

    if (!smsStatus) return res.status(500).json({ message: "Failed to send OTP" });

    res.json({ message: "OTP sent successfully" });
  } catch (error) {
    next(error);
  }
};



// VERIFY OTP (LOGIN / SIGNUP)
export const verifyOtp = async (req, res, next) => {
  try {
    let { name, phone, otp } = req.body;

    // Normalize phone: always store in +91XXXXXXXXXX format
    if (!phone.startsWith("+")) {
      phone = `+91${phone}`;
    }

    // Find latest OTP for this phone
    const record = await Otp.findOne({ phone }).sort({ createdAt: -1 });

    if (!record) {
      return res.status(404).json({ message: "OTP not found" });
    }

    // Check expiry
    if (record.expiresAt < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    // Check OTP match
    if (record.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Find or create user
    let user = await User.findOne({ phone });
    if (!user) {
      // If user does not exist, create new one using the name from request
      if (!name) {
        return res.status(400).json({ message: "Name is required for new users" });
      }
      user = await User.create({ name, phone });
    }

    // Delete used OTP (optional but recommended)
    await Otp.deleteMany({ phone });

    // Generate token
    const token = generateToken({ id: user._id });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email || "",
        phone: user.phone,
      },
    });
  } catch (error) {
    next(error);
  }
};

//Logout
export const logout = async (req, res, next) => {
  try {
    res.clearCookie("token");
    res.json({ message: "Logout successful" });
  } catch (error) {
    next(error);
  }
}