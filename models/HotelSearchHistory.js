import mongoose from 'mongoose';

const hotelSearchHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Links to a logged-in user, but is optional
    },
    location: {
      type: String,
      required: true,
    },
    checkInDate: {
      type: Date,
    },
    checkOutDate: {
      type: Date,
    },
    guests: {
      type: Number,
    },
    rooms: {
      type: Number,
    },
    
    pets: {
      type: Boolean,
      default: false, 
    },
    resultsCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const HotelSearchHistory = mongoose.model("HotelSearchHistory", hotelSearchHistorySchema);
export default HotelSearchHistory;