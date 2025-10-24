import express from 'express';
import {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
} from '../controllers/job.controller.js';

import { adminAuth } from '../middlewares/adminAuth.js';

const router = express.Router();

/*
 * @route   GET /api/jobs
 * @desc    Get all job postings
 * @access  Public
 */
router.get('/', getAllJobs);

/*
 * @route   GET /api/jobs/:id
 * @desc    Get a single job by its MongoDB _id
 * @access  Public
 */
router.get('/:id', getJobById);


/*
 * @route   POST /api/jobs
 * @desc    Create a new job posting
 * @access  Admin (Protected)
 */

router.post('/',adminAuth, createJob); 

/*
 * @route   PUT /api/jobs/:id
 * @desc    Update an existing job posting
 * @access  Admin (Protected)
 */

router.put('/:id',adminAuth, updateJob); 

/*
 * @route   DELETE /api/jobs/:id
 * @desc    Delete a job posting
 * @access  Admin (Protected)
 */

router.delete('/:id',adminAuth, deleteJob);

export default router;