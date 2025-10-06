import express from "express";
import authRoutes from './auth.routes.js';
import reviewRoutes from "./reviewRoutes.js";
import adminRoutes from "./admin.routes.js";



const router = express.Router();

router.use("/auth", authRoutes);
router.use("/reviews", reviewRoutes);
router.use("/admin", adminRoutes);


export default router;
