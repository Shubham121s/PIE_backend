import { Registration } from "../models/registrationModel.js";

// Create new registration
export const createRegistration = async (req, res, next) => {
  try {
    const { name, company, email, mobile, city } = req.body;

    if (!name || !company || !email || !mobile || !city) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await Registration.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const registration = await Registration.create({
      name,
      company,
      email,
      mobile,
      city
    });

    res.status(201).json({
      message: "Registration successful",
      registration
    });
  } catch (error) {
    next(error);
  }
};

// Get all registrations (Admin)
export const getAllRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });
    res.status(200).json({ registrations });
  } catch (error) {
    next(error);
  }
};
