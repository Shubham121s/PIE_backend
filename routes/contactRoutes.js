import express from 'express';
import {
  submitContactForm,
  getAllSubmissions,
  updateSubmissionStatus,
  deleteSubmission
} from '../controllers/contactController.js';
import { adminAuth } from '../middlewares/adminAuth.js'; // Your admin auth middleware

const router = express.Router();

// --- PUBLIC ROUTE ---
// POST /api/contact (User submits the form)
router.post('/', submitContactForm);

// --- ADMIN-ONLY ROUTES ---
// GET /api/contact (Admin views all submissions)
router.get('/', adminAuth, getAllSubmissions);

// PUT /api/contact/:id (Admin updates status from 'New' to 'Read')
router.put('/:id', adminAuth, updateSubmissionStatus);

// DELETE /api/contact/:id (Admin deletes a submission)
router.delete('/:id', adminAuth, deleteSubmission);

export default router;