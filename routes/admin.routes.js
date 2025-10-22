import express from "express";
import {
  registerAdmin,
  loginAdmin,
  logoutAdmin,
  getAllReviews,
  getAllUsers,
  getAdminProfile
} from "../controllers/admin.controller.js";
import { adminAuth } from "../middlewares/adminAuth.js";




const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin); 
router.get("/users", adminAuth, getAllUsers);
router.get("/reviews", adminAuth, getAllReviews);
router.get("/profile", adminAuth, getAdminProfile);



export default router;