import express from "express";
import { searchLocation, addLocation, searchAirports } from "../controllers/locationController.js";

 import { adminAuth } from '../middlewares/adminAuth.js'; 

const router = express.Router();

router.get("/search", searchLocation);
router.get("/search-airports", searchAirports);


router.post("/",  adminAuth,  addLocation); 

export default router;