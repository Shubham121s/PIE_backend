import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true, // Converts 'summer25' to 'SUMMER25'
    trim: true,
  },
  discount: {
    type: Number,
    required: true,
  },
  discountType: {
    type: String,
    enum: ['Percentage', 'Flat'],
    default: 'Percentage',
  },
  description: { type: String, required: true },
  expirationDate: {
    type: Date,
    required: true,
  },
  isValid: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

const Coupon = mongoose.model('Coupon', couponSchema);
export default Coupon;