import User from "../models/user.model.js";
import Otp from "../models/otp.model.js";
import { generateOtp } from "../utils/generateOtp.js";
import { generateToken } from "../utils/jwt.js";
import { sendSMS } from "../utils/twilio.js";
import axios from 'axios';
import Booking from "../models/Booking.js";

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
// ===================================================================
// ✅ New Function to Send SMS via Neodove
// ===================================================================
const sendNeodoveSMS = async (phone, otpCode) => {
  try {
    const user = process.env.NEODOVE_USER;
    const password = process.env.NEODOVE_PASSWORD;
    const senderid = process.env.NEODOVE_SENDERID;
    const entityid = process.env.NEODOVE_ENTITYID;
    const tempid = process.env.NEODOVE_TEMPID;

    // The message template from your cURL command
    const message = `${otpCode} is the OTP to validate your phone number with the BroomBoom Cabs App. Please do not share the OTP with anyone, BroomBoom Cabs Thanks.`;

    // URL-encode the message
    const encodedMessage = encodeURIComponent(message);

    // Construct the final URL
    const url = `http://message.neodove.com/sendsms.jsp?user=${user}&password=${password}&senderid=${senderid}&mobiles=${phone}&sms=${encodedMessage}&tempid=${tempid}&entityid=${entityid}`;

    // Make the API call
    const response = await axios.get(url);

    console.log('Neodove SMS Response:', response.data);

    // Check if the response indicates success (you may need to adjust this based on Neodove's actual success response)
    if (response.data && !response.data.includes("error")) {
      return true; // SMS sent successfully
    } else {
      return false; // Failed to send SMS
    }
  } catch (error) {
    console.error("Failed to send SMS via Neodove:", error.message);
    return false;
  }
};


// ===================================================================
// ✅ SEND OTP (Updated to use Neodove)
// ===================================================================
export const sendOtp = async (req, res, next) => {
  try {
    let { phone } = req.body;

    // Normalize phone number to include country code if not present
    if (!phone.startsWith("+91")) {
      phone = `+91${phone}`;
    }

    const otpCode = generateOtp();

    // Create or update OTP record
    await Otp.findOneAndUpdate(
      { phone },
      { otp: otpCode, expiresAt: new Date(Date.now() + 5 * 60 * 1000) },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Use the new function to send SMS
    const smsStatus = await sendNeodoveSMS(phone, otpCode);

    if (!smsStatus) {
      return res.status(500).json({ message: "Failed to send OTP" });
    }

    res.json({ message: "OTP sent successfully" });
  } catch (error) {
    next(error);
  }
};

// ===================================================================
// ✅ VERIFY OTP (LOGIN / SIGNUP) - No changes needed here
// ===================================================================
// export const verifyOtp = async (req, res, next) => {
//   try {
//     let { name, phone, otp } = req.body;

//     if (!phone.startsWith("+")) {
//       phone = `+91${phone}`;
//     }

//     const record = await Otp.findOne({ phone }).sort({ createdAt: -1 });

//     if (!record || record.otp !== otp) {
//       return res.status(400).json({ message: "Invalid OTP" });
//     }
//     if (record.expiresAt < new Date()) {
//       return res.status(400).json({ message: "OTP expired" });
//     }

//     let user = await User.findOne({ phone });
//     if (!user) {
//       if (!name) return res.status(400).json({ message: "Name is required for new users" });
//       user = await User.create({ name, phone });
//     }

//     await Otp.deleteMany({ phone });

//     const token = generateToken({ id: user._id });

//     res.json({
//       message: "Login successful",
//       token,
//       user: { id: user._id, name: user.name, email: user.email || "", phone: user.phone },
//     });
//   } catch (error) {
//     next(error);
//   }
// };
export const verifyOtp = async (req, res, next) => {
  try {
    let { name, phone, otp } = req.body;

    if (!phone.startsWith("+")) {
      phone = `+91${phone}`;
    }

    const record = await Otp.findOne({ phone }).sort({ createdAt: -1 });

    if (!record || record.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }
    if (record.expiresAt < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    // =============================
    // 🔹 STEP 1: Check if user exists
    // =============================
    let user = await User.findOne({ phone });

    // =============================
    // 🔹 STEP 2: If not found, create a new user
    // =============================
    if (!user) {
      if (!name) return res.status(400).json({ message: "Name is required for new users" });
      user = await User.create({ name, phone });
    }

    // =============================
    // 🔹 STEP 3: Sync bookings if admin had already created a user with same phone
    // =============================
    // Find any "duplicate" user (like admin-created entry) with same phone but different _id
    const duplicateUser = await User.findOne({
      phone,
      _id: { $ne: user._id }
    });

    if (duplicateUser) {
      // Import Booking model at top of this file
      // import Booking from "../models/Booking.js";

      // Transfer all bookings of old user to the real (logged-in) user
      await Booking.updateMany({ user: duplicateUser._id }, { user: user._id });

      // (Optional) Delete duplicate admin-created user to clean up DB
      // await User.findByIdAndDelete(duplicateUser._id);
    }

    // =============================
    // 🔹 STEP 4: Cleanup OTP and generate JWT
    // =============================
    await Otp.deleteMany({ phone });

    const token = generateToken({ id: user._id });

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email || "", phone: user.phone },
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

// /userController.js
export const subscribeToDeals = async (req, res) => {
  try {
    const user = await User.findById(req.user.id); // req.user.id comes from your auth middleware
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    user.isSubscribedToDeals = true;
    await user.save();
    res.json({ message: 'Successfully subscribed to deals', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};