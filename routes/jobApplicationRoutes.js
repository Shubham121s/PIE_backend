import express from 'express';
import { submitApplication, getAllApplications } from '../controllers/jobApplicationController.js';
import { adminAuth } from '../middlewares/adminAuth.js';
import multer from 'multer';
import { storage } from '../config/cloudinary.js'; // Updated Cloudinary storage

const router = express.Router();
const upload = multer({ storage }); // Multer ko storage ke saath initialize karein

// Public route for users to submit applications (with file upload)
router.post('/', upload.single('portfolio'), submitApplication);

// Admin route to view all applications
router.get('/', adminAuth, getAllApplications);

export default router;