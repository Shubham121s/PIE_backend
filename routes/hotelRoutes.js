import express from 'express';
import {
  createHotel,
  getAllHotels,
  getHotelById,
  updateHotel,
  deleteHotel,
  getUniqueLocations,
  getAllHotelsAdmin,
  getHotelByIdAdmin,
  getUniqueCities,  // <-- Naya import
  getUniqueStates   // <-- Naya import
} from '../controllers/hotelController.js';
import { adminAuth } from '../middlewares/adminAuth.js';

const router = express.Router();

// --- Public Routes (Users ke liye) ---
// (Specific routes hamesha dynamic routes se pehle aate hain)

// Public search
router.get('/', getAllHotels); 

// Public search helpers (for search bar dropdowns)
router.get('/locations', getUniqueLocations);
router.get('/cities', getUniqueCities);     // <-- Naya route
router.get('/states', getUniqueStates);     // <-- Naya route

// --- Admin Routes (Admin Panel ke liye) ---

// Get all hotels for Admin Dashboard (must come before /:id)
router.get('/admin/all', adminAuth, getAllHotelsAdmin); 

// Get single hotel for Admin Edit form (must come before /:id)
router.get('/admin/:id', adminAuth, getHotelByIdAdmin); 

// Admin create new hotel
router.post('/', adminAuth, createHotel);

// --- Dynamic Routes (Sabse aakhir mein) ---

// Public details page (ye hamesha admin routes ke baad aayega)
router.get('/:id', getHotelById); 

// Admin update hotel
router.put('/:id', adminAuth, updateHotel);

// Admin delete hotel
router.delete('/:id', adminAuth, deleteHotel);

export default router;