import express from 'express';
import {
  createBooking,
  getMyBookings,
  getAllBookings,
  adminCreateBooking,
  adminUpdateBooking,
  deleteBooking,
  getBookingById
} from '../controllers/bookingController.js';
import { adminAuth } from '../middlewares/adminAuth.js';
import authMiddleware  from '../middlewares/auth.middleware.js';


const router = express.Router();

// --- User Routes ---
// POST /api/bookings/
router.post('/', authMiddleware, createBooking); 
// GET /api/bookings/my-bookings
router.get('/my-bookings', authMiddleware, getMyBookings); 

// --- Admin Routes ---
// GET /api/bookings/admin/all
router.get('/admin/all', adminAuth, getAllBookings);

// POST /api/bookings/admin/create
router.post('/admin/create', adminAuth, adminCreateBooking); 
router.get('/admin/:id', adminAuth, getBookingById);

// PUT /api/bookings/admin/:id
router.put('/admin/:id', adminAuth, adminUpdateBooking); 

// DELETE /api/bookings/admin/:id
router.delete('/admin/:id', adminAuth, deleteBooking);

export default router;