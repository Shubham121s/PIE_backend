import mongoose from 'mongoose';

const photographerApplicationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
  },
  portfolioUrl: {
    type: String,
    required: [true, 'Portfolio file is required'],
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending',
  },
}, {
  timestamps: true, 
});

const PhotographerApplication = mongoose.model('PhotographerApplication', photographerApplicationSchema);
export default PhotographerApplication;