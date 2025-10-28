import express from 'express';
import { 
  createPartnerLead, 
  getAllPartnerLeads, 
  deletePartnerLead,
  updateLeadStatus 
} from '../controllers/partnerLeadController.js';
import { adminAuth } from '../middlewares/adminAuth.js';

const router = express.Router();

// Public route for form submission
router.post('/', createPartnerLead);

// Admin routes
router.get('/', adminAuth, getAllPartnerLeads);
router.delete('/:id', adminAuth, deletePartnerLead);
router.put('/:id', adminAuth, updateLeadStatus); 

export default router;