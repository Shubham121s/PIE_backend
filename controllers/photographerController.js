import PhotographerApplication from '../models/PhotographerApplication.js';

// @desc    Submit a new photographer application
// @route   POST /api/photographer-applications
// @access  Public
export const submitApplication = async (req, res, next) => {
  try {
    const { name, email, phone } = req.body;

    // Validation
    if (!name || !email || !phone) {
        return res.status(400).json({ message: 'Please fill out all required fields.' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'A portfolio file is required.' });
    }

    // Get the original URL from the uploaded file
    let portfolioUrl = req.file.path;

    // --- THIS IS THE CRITICAL FIX ---
    // If Cloudinary identifies the file as 'raw' (like a PDF or DOC),
    // we MUST change '/upload/' to '/raw/upload/' for the URL to work in a browser.
    if (req.file.resource_type === 'raw') {
        portfolioUrl = portfolioUrl.replace('/upload/', '/raw/upload/');
    }
    // --- END OF FIX ---

    // Create the application with the corrected URL
    const newApplication = await PhotographerApplication.create({
      name,
      email,
      phone,
      portfolioUrl: portfolioUrl, 
    });

    res.status(201).json({ message: 'Application submitted successfully!', data: newApplication });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all photographer applications (for Admin)
// @route   GET /api/photographer-applications
// @access  Private/Admin
export const getApplications = async (req, res, next) => {
  try {
    const applications = await PhotographerApplication.find().sort({ createdAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    next(error);
  }
};