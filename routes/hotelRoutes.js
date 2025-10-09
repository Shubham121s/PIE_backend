import express from 'express';
import {
  createHotel,
  getAllHotels,
  getHotelById,
  updateHotel,
  deleteHotel,
  getUniqueLocations
} from '../controllers/hotelController.js';

import { adminAuth } from '../middlewares/adminAuth.js';

const router = express.Router();
router.get('/locations', getUniqueLocations); 
// --- PUBLIC ROUTES (for users) ---
router.get('/', getAllHotels);
router.get('/:id', getHotelById);


router.post('/', adminAuth ,createHotel);
router.put('/:id', adminAuth, updateHotel);
router.delete('/:id', adminAuth, deleteHotel);

export default router;