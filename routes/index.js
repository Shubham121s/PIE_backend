import express from "express";
import authRoutes from './auth.routes.js';
import reviewRoutes from "./reviewRoutes.js";
import adminRoutes from "./admin.routes.js";
import leadRoutes from './leadRoutes.js';
import consultationRoutes from './consultationRoutes.js';



const router = express.Router();
router.use(express.json());

router.use("/auth", authRoutes);
router.use("/reviews", reviewRoutes);
router.use("/admin", adminRoutes);
router.use("/leads", leadRoutes);
router.use('/consultations', consultationRoutes);


export default router;
