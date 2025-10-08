import BusinessLead from '../models/BusinessLead.js';

// @desc    Submit a new business lead from the form
// @route   POST /api/leads/submit
// @access  Public
export const submitBusinessLead = async (req, res, next) => {
  try {
    const { fullName, company, email, mobileNumber, city, referralCode } = req.body;

    // Basic validation
    if (!fullName || !company || !email || !mobileNumber || !city) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const newLead = await BusinessLead.create({
      fullName,
      company,
      email,
      mobileNumber,
      city,
      referralCode,
    });

    res.status(201).json({ message: 'Form submitted successfully!', lead: newLead });
  } catch (error) {
    next(error);
  }
};


// @desc    Get all business leads (for admin)
// @route   GET /api/leads/admin/all
// @access  Private/Admin
export const getAllBusinessLeads = async (req, res, next) => {
  try {
    // Find all leads and sort by the newest first
    const leads = await BusinessLead.find().sort({ createdAt: -1 });
    
    res.status(200).json(leads);
  } catch (error) {
    next(error);
  }
};