// backend/routes/categoryRoutes.js
import express from 'express';
import {
  createCategory,
  getAllCategoriesAdmin,
  getPublicCategories,
  updateCategory,
  deleteCategory,
  getCategoryByIdAdmin
} from '../controllers/categoryController.js';
import { adminAuth } from '../middlewares/adminAuth.js'; 

const router = express.Router();

// --- Public Route (Filter Sidebar ke liye) ---
router.get('/public/all', getPublicCategories);

// --- Admin Routes (Manage Categories ke liye) ---
router.get('/admin/all', adminAuth, getAllCategoriesAdmin);
router.get('/admin/:id', adminAuth, getCategoryByIdAdmin);
router.post('/', adminAuth, createCategory);
router.put('/:id', adminAuth, updateCategory);
router.delete('/:id', adminAuth, deleteCategory);

export default router;