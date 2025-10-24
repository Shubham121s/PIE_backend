import JobApplication from '../models/JobApplication.js';
import Job from '../models/job.model.js'; // Job model import karein

// @desc    Submit a new job application
// @route   POST /api/job-applications
// @access  Public
export const submitApplication = async (req, res, next) => {
  try {
    const { name, email, phone, jobId } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Portfolio file (PDF/DOCX) is required.' });
    }
    if (!name || !email || !phone || !jobId) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    // PDF/DOCX ke liye Cloudinary URL fix karein
    let portfolioUrl = req.file.path;
    if (req.file.resource_type === 'raw') {
      portfolioUrl = portfolioUrl.replace('/upload/', '/raw/upload/');
    }

    const newApplication = await JobApplication.create({
      name,
      email,
      phone,
      portfolioUrl,
      job: jobId
    });

    res.status(201).json({ message: 'Application submitted successfully!' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all job applications (Admin)
// @route   GET /api/job-applications
// @access  Private/Admin
export const getAllApplications = async (req, res, next) => {
  try {
    const applications = await JobApplication.find()
      .populate('job', 'title jobId') // Job ki details bhi saath mein bhejega
      .sort({ createdAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    next(error);
  }
};