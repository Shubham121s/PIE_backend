import mongoose from 'mongoose';

const contactSubmissionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
  },
 subject: {
  type: String,
  required: [true, 'Subject is required'],
  trim: true,
  enum: [
    'General Inquiry',
    'New Booking Request',
    'Modify Existing Booking',
    'Cancel Booking',
    'Payment & Billing Issue',
    'Refund Request',
    'Feedback or Complaint',
    'Special Request (Check-in, etc.)',
    'Group & Event Booking',
    'Lost & Found',
    'Other'
  ],
},
  message: {
    type: String,
    required: [true, 'Message is required'],
  },
  status: {
    type: String,
    enum: ['New', 'Read'],
    default: 'New',
  },
}, {
  timestamps: true,
});

const ContactSubmission = mongoose.model('ContactSubmission', contactSubmissionSchema);
export default ContactSubmission;