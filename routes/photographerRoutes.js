import express from 'express';
import { submitApplication, getApplications } from '../controllers/photographerController.js';
import multer from 'multer';
import { storage } from '../config/cloudinary.js'; 
import { adminAuth } from '../middlewares/adminAuth.js';

const router = express.Router();
const upload = multer({ storage });


router.post('/', upload.single('portfolio'), submitApplication);


router.get('/', adminAuth, getApplications);

export default router;