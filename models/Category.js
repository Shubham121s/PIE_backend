// backend/models/Category.js
import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required.'],
    unique: true,
    trim: true,
    // Example: "OYO Rooms", "Townhouse"
  },
  description: {
    type: String,
    trim: true,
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

categorySchema.index({ isPublished: 1, order: 1 });

const Category = mongoose.model('Category', categorySchema);
export default Category;