import express from 'express';
import {
  getAllPublishedPosts,
  getPostBySlug,
  getAllPostsAdmin,
  getPostByIdAdmin,
  createPost,
  updatePost,
  deletePost
} from '../controllers/blogController.js';
import { adminAuth } from '../middlewares/adminAuth.js';
import multer from 'multer';
import { storage } from '../config/cloudinary.js'; // Your Cloudinary storage config

const router = express.Router();
// Configure multer to use Cloudinary storage
const upload = multer({ storage }); 

// --- PUBLIC ROUTES ---
// GET /api/blog
router.get('/', getAllPublishedPosts);
// GET /api/blog/:slug
router.get('/:slug', getPostBySlug);

// --- ADMIN ROUTES ---
// GET /api/blog/admin/all
router.get('/admin/all', adminAuth, getAllPostsAdmin);
// GET /api/blog/admin/:id
router.get('/admin/:id', adminAuth, getPostByIdAdmin);
// POST /api/blog
router.post('/', adminAuth, upload.single('bannerImage'), createPost);
// PUT /api/blog/admin/:id
router.put('/admin/:id', adminAuth, upload.single('bannerImage'), updatePost);
// DELETE /api/blog/admin/:id
router.delete('/admin/:id', adminAuth, deletePost);

export default router;



