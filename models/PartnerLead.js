import mongoose from 'mongoose';

const partnerLeadSchema = new mongoose.Schema({
  salutation: { 
    type: String,
    enum: ['Mr', 'Mrs', 'Ms', 'Miss', 'Dr', 'Other'] 
  },
  firstName: { 
    type: String, 
    required: true 
  },
  lastName: { 
    type: String 
  },
  email: { 
    type: String, 
    required: true 
  },
  phone: { 
    type: String, 
    required: true 
  },
  requestType: { 
    type: [String] // e.g., ['Callback', 'White paper']
  },
  message: { 
    type: String 
  },
  formSource: { 
    type: String, 
    default: 'Connecting Page'
  },
  remark:{
    type: String

  },
  status: { 
    type: String, 
    enum: ['New', 'Contacted', 'Closed'], 
    default: 'New' 
  },
}, { timestamps: true });

const PartnerLead = mongoose.model('PartnerLead', partnerLeadSchema);
export default PartnerLead;