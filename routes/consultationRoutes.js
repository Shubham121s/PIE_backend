import express from 'express';
import { submitConsultationRequest, getConsultationRequests } from '../controllers/consultationController.js';

import { adminAuth } from '../middlewares/adminAuth.js';

const router = express.Router();

// No changes needed
router.post('/submit', submitConsultationRequest);

// No changes needed
router.get('/admin/all', adminAuth ,getConsultationRequests);

export default router;