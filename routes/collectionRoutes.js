import express from 'express';
import {
  createCollection,
  getAllCollectionsAdmin,
  getPublicCollections,
  updateCollection,
  deleteCollection,
  getCollectionByIdAdmin
} from '../controllers/collectionController.js';
import { adminAuth } from '../middlewares/adminAuth.js'; 

const router = express.Router();

// --- Public Route (FilterSidebar ke liye) ---
router.get('/public/all', getPublicCollections);

// --- Admin Routes ---
router.get('/admin/all', adminAuth, getAllCollectionsAdmin);
router.get('/admin/:id', adminAuth, getCollectionByIdAdmin);
router.post('/', adminAuth, createCollection);
router.put('/:id', adminAuth, updateCollection);
router.delete('/:id', adminAuth, deleteCollection);

export default router;