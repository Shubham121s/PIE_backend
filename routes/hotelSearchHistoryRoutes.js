import express from "express";
import { saveHotelSearch, getHotelSearchHistory } from "../controllers/hotelSearchHistoryController.js";
import { adminAuth } from "../middlewares/adminAuth.js";
import optionalAuth from "../middlewares/optionalAuth.middleware.js";

const router = express.Router();

// This route setup is already correct
router.post("/", optionalAuth, saveHotelSearch); 
router.get("/", adminAuth, getHotelSearchHistory); 

export default router;