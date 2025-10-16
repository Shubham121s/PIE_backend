import express from "express";
import { createRegistration, getAllRegistrations } from "../controllers/registrationController.js";

const router = express.Router();

// POST: User submits form
router.post("/register", createRegistration);

// GET: Admin views all submissions
router.get("/all", getAllRegistrations);

export default router;
