import mongoose from 'mongoose';

const collectionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Collection name is required.'],
    unique: true,
    trim: true,
    // Example: "Near Airport"
  },
  description: {
    type: String,
    trim: true,
    // Example: "Hotels that are close to the airport."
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


collectionSchema.index({ isPublished: 1, order: 1 });

const Collection = mongoose.model('Collection', collectionSchema);
export default Collection;