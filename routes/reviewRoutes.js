import express from "express";
import { createReview, getAllReviews } from "../controllers/reviewController.js";
import  authMiddleware  from "../middlewares/auth.middleware.js"; 

const router = express.Router();

router.post("/", authMiddleware, createReview);
router.get("/", getAllReviews);

export default router;