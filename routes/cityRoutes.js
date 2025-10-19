import express from 'express';
import {
  getAllCities,
  searchCities,
  addCity,
  deleteCity
} from '../controllers/cityController.js';
import { adminAuth } from '../middlewares/adminAuth.js'; 

const router = express.Router();

// --- PUBLIC ROUTES ---
router.get('/', getAllCities); 
router.get('/search', searchCities); 

// --- ADMIN-ONLY ROUTES ---
router.post('/', adminAuth, addCity);
router.delete('/:id', adminAuth, deleteCity);

export default router;