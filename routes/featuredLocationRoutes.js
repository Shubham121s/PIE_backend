import express from 'express';
import {
  createFeaturedLocation,
  getAllFeaturedLocationsAdmin,
  getPublicFeaturedLocations,
  updateFeaturedLocation,
  deleteFeaturedLocation,
  getFeaturedLocationByIdAdmin
} from '../controllers/featuredLocationController.js';
import { adminAuth } from '../middlewares/adminAuth.js'; 

const router = express.Router();

// --- Public Route (Header ke liye) ---
router.get('/public/all', getPublicFeaturedLocations);

// --- Admin Routes ---
router.post('/', adminAuth, createFeaturedLocation);



router.get('/admin/all', adminAuth, getAllFeaturedLocationsAdmin); 
router.get('/admin/:id', adminAuth, getFeaturedLocationByIdAdmin);


router.put('/:id', adminAuth, updateFeaturedLocation);
router.delete('/:id', adminAuth, deleteFeaturedLocation);

export default router;