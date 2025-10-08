import mongoose from 'mongoose';

const consultationRequestSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
  },
  yourName: {
    type: String,
    required: [true, 'Your name is required'],
    trim: true,
  },
  workEmail: {
    type: String,
    required: [true, 'Work email is required'],
    trim: true,
    lowercase: true,
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
  },
  numberOfEmployees: {
    type: String,
    required: [true, 'Number of employees is required'],
    
    enum: [
      '1-10',
      '11-50',
      '51-200',
      '201-500',
      '500+'
    ],
  },
}, {
  timestamps: true,
});

const ConsultationRequest = mongoose.model('ConsultationRequest', consultationRequestSchema);
export default ConsultationRequest;