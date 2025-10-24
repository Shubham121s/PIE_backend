import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  portfolioUrl: {
    type: String,
    required: true,
  },
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job', 
    required: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'Viewed', 'Contacted', 'Rejected'],
    default: 'Pending',
  },
}, { timestamps: true });

const JobApplication = mongoose.model('JobApplication', jobApplicationSchema);
export default JobApplication;