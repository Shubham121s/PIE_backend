import bcrypt from "bcryptjs";
import Admin from "../models/admin.model.js";
import { generateToken } from "../utils/jwt.js";
import User from "../models/user.model.js";
import {Review }from "../models/Review.js";




// Admin Register
export const registerAdmin = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const exists = await Admin.findOne({ email });
    if (exists) return res.status(409).json({ message: "Admin already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const admin = await Admin.create({ name, email, password: hashed });

    res.status(201).json({ message: "Admin created", admin: { id: admin._id, name: admin.name, email: admin.email } });
  } catch (err) {
    next(err);
  }
};

// Admin Login
export const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    const token = generateToken({ id: admin._id, role: admin.role });

    res.json({ message: "Admin login successful", token });
  } catch (err) {
    next(err);
  }
};
// --- ADD THIS NEW FUNCTION ---
// @desc    Get admin profile
// @route   GET /api/admin/profile
// @access  Private (Admin)
export const getAdminProfile = async (req, res, next) => {
  try {
    // req.admin.id comes from your adminAuth middleware
    const admin = await Admin.findById(req.admin.id).select("-password");

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    
    res.status(200).json(admin);
  } catch (err) {
    next(err);
  }
};

//Admin Logout
export const logoutAdmin = async (req, res, next) => {
  try {
    
    res.status(200).json({ message: "Admin logged out successfully" });
  } catch (err) {
    next(err);
  }
};

// Admin Fetch All Users
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

// Admin Fetch All Reviews
export const getAllReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find().populate("user", "name email");
    res.json({ reviews });
  } catch (err) {
    next(err);
  }
};