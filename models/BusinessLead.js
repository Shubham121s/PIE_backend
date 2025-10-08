import mongoose from 'mongoose';

const businessLeadSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
  },
  mobileNumber: {
    type: String,
    required: [true, 'Mobile number is required'],
    trim: true,
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true,
  },
  referralCode: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true, 
});

const BusinessLead = mongoose.model('BusinessLead', businessLeadSchema);
export default BusinessLead;