import express from "express";
import { register, sendOtp, verifyOtp,logout,subscribeToDeals } from "../controllers/auth.controller.js";
import  authMiddleware  from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/logout", logout);
router.post('/subscribe-deals', authMiddleware, subscribeToDeals);

export default router;
