import mongoose from 'mongoose';

const citySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true, // Prevents duplicate city names
    trim: true,
  },
  state: {
    type: String,
    trim: true,
  },
  country: {
    type: String,
    default: 'India',
    trim: true,
  },
  isActive: {
    type: Boolean,
    default: true, // Allows you to enable/disable cities in search
  },
}, {
  timestamps: true,
});

// Add a text index to the 'name' field for fast, partial text searches
citySchema.index({ name: 'text' });

const City = mongoose.model('City', citySchema);
export default City;