import ContactSubmission from '../models/ContactSubmission.js';

// @desc    Submit a new contact form
// @route   POST /api/contact
// @access  Public
export const submitContactForm = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validation
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ message: 'Please fill out all fields.' });
    }

    // Create and save the new submission
    const submission = await ContactSubmission.create({
      name,
      email,
      phone,
      subject,
      message,
    });

    res.status(201).json({ message: 'Your message has been sent successfully!',
          submission: {
            id: submission._id,
            name: submission.name,
            email: submission.email,
            subject: submission.subject,
            createdAt: submission.createdAt
        }
     });
  } catch (error) {
    // This will catch validation errors (e.g., if 'subject' is not in the enum)
    next(error);
  }
};

// @desc    Get all contact submissions (for Admin)
// @route   GET /api/contact
// @access  Private/Admin
export const getAllSubmissions = async (req, res, next) => {
  try {
    const submissions = await ContactSubmission.find().sort({ createdAt: -1 });
    res.status(200).json(submissions);
  } catch (error) {
    next(error);
  }
};

// @desc    Update submission status (Admin)
// @route   PUT /api/contact/:id
// @access  Private/Admin
export const updateSubmissionStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!status || !['New', 'Read'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status.' });
    }

    const submission = await ContactSubmission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found.' });
    }

    res.status(200).json(submission);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a submission (Admin)
// @route   DELETE /api/contact/:id
// @access  Private/Admin
export const deleteSubmission = async (req, res, next) => {
  try {
    const submission = await ContactSubmission.findByIdAndDelete(req.params.id);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found.' });
    }
    res.status(200).json({ message: 'Submission deleted successfully.' });
  } catch (error) {
    next(error);
  }
};