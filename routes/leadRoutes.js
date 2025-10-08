import express from 'express';
import { submitBusinessLead, getAllBusinessLeads } from '../controllers/leadController.js';
import { adminAuth } from '../middlewares/adminAuth.js';

const router = express.Router();

// Public route for anyone to submit the form
router.post('/submit', submitBusinessLead);


router.get('/all', adminAuth, getAllBusinessLeads);

export default router;