import mongoose from 'mongoose';

const AMENITY_LIST = [
  // ... (Aapki poori list)
  'AC', 'Free Wifi', 'Kitchen', 'TV', 'Power backup', 'Geyser', 
  'Parking facility', 'Elevator', 'In-house Restaurant', 'CCTV cameras', 
  'Dining area', 'Reception', 'Caretaker', 'Security', '24/7 check-in', 
  'Free parking', 'Private Check-in/Check-out', 'Luggage assistance', 
  'Taxi service', 'Daily housekeeping', 'Fire extinguisher', 'First-aid kit',
  'Card Payment', 'Private entrance', 'Seating area', 'Queen Sized Bed', 
  'Mini Fridge', 'Hair Dryer', 'Late check-in', 'Early check-out',
  'Room Service', 'Laundry Service', 'Attached Bathroom', 'Swimming Pool',
  'Conference Room', 'Bar', 'Gym', 'Spa', 'Banquet Hall', 'Newspaper',
  'Balcony', 'Ironing Service', 'Wheelchair Accessible', 'Laptop Friendly Workspace'
];

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  
  
  location: { type: String, required: true, trim: true },

  
  city: {
    type: String,
    required: [true, 'City is required for filtering'],
    trim: true
  },
  state: {
    type: String,
    required: [true, 'State is required for filtering'],
    trim: true
  },
  

  address: { type: String, required: true, trim: true }, // Yeh poora address hai
  description: { type: String, required: true },
  mainImage: { type: String, required: true },
  galleryImages: { type: [String], default: [] },
  
  originalPrice: { type: Number },
  
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewsCount: { type: Number, default: 0 },

  amenities: {
    type: [{
      type: String,
      enum: AMENITY_LIST
    }],
    default: []
  },
  coupons: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Coupon'
  }],
  
  petsAllowed: {
    type: Boolean,
    default: false 
  },
  
  collections: { type: [String], default: [] },
  categories: { type: [String], default: [] },
  accommodationType: { type: String },

  coordinates: {
    lat: { type: Number },
    lng: { type: Number },
  },

  isPublished: {
    type: Boolean,
    default: true, 
  },

}, { timestamps: true });

// --- NAYA INDEX ---
// Yeh filtering ko super-fast banayega
hotelSchema.index({ state: 1, city: 1 });

const Hotel = mongoose.model('Hotel', hotelSchema);
export default Hotel;