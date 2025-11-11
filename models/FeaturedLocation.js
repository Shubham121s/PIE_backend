import mongoose from 'mongoose';

const featuredLocationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    // Example: "Bangalore"
  },
  popularLocalities: {
    type: [String],
    default: [],
    // Example: ["Koramangala", "Rajaji Nagar", "Mg Road", "Indiranagar"]
  },
  isPublished: {
    type: Boolean,
    default: true,
    
  },
  order: {
    type: Number,
    default: 0,
    
  }
}, { timestamps: true });


featuredLocationSchema.index({ isPublished: 1, order: 1 });

const FeaturedLocation = mongoose.model('FeaturedLocation', featuredLocationSchema);
export default FeaturedLocation;