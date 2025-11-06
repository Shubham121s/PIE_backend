import PartnerLead from '../models/PartnerLead.js';

// @desc    Submit a new partner lead ("Let's Talk" form)
// @route   POST /api/partner-leads
// @access  Public
export const createPartnerLead = async (req, res, next) => {
  try {
    const { 
      salutation, 
      firstName, 
      lastName, 
      email, 
      phone, 
      requestType, 
      message, 
      formSource 
    } = req.body;
    
    // Validation
    if (!firstName || !email || !phone) {
      return res.status(400).json({ message: 'First Name, Email, and Phone are required.' });
    }
    
    // Create the lead *only* with user-submittable fields.
    // 'remark' and 'status' are ignored and will use the model's default.
    const newLead = await PartnerLead.create({
      salutation, 
      firstName, 
      lastName, 
      email, 
      phone, 
      requestType, 
      message, 
      formSource
    });
    
    res.status(201).json({ message: 'Submission successful! We will contact you soon.', lead: newLead });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all partner leads (Admin)
// @route   GET /api/partner-leads
// @access  Private/Admin
export const getAllPartnerLeads = async (req, res, next) => {
  try {
    const leads = await PartnerLead.find().sort({ createdAt: -1 });
    res.status(200).json(leads);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a lead (status, remark, etc.) (Admin)
// @route   PUT /api/partner-leads/:id
// @access  Private/Admin
export const adminUpdateLead = async (req, res, next) => {
  try {
    // Admin can update any field, including status and remark
    const { status, remark, ...otherData } = req.body;

    const updateFields = { ...otherData };

    if (status && ['New', 'Contacted', 'Closed'].includes(status)) {
      updateFields.status = status;
    }
    
    // Allow admin to add or update a remark
    // If remark is an empty string, it will be saved as empty
    if (remark !== undefined) {
      updateFields.remark = remark;
    }

    const lead = await PartnerLead.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields }, // Use $set to only update provided fields
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found.' });
    }
    res.status(200).json(lead);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a partner lead (Admin)
// @route   DELETE /api/partner-leads/:id
// @access  Private/Admin
export const deletePartnerLead = async (req, res, next) => {
  try {
    const lead = await PartnerLead.findByIdAndDelete(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found.' });
    }
    res.status(200).json({ message: 'Lead deleted successfully.' });
  } catch (error) {
    next(error);
  }
};