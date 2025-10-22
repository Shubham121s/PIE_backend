import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
  },
  hotel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hotel',
    required: true,
  },
  
  // Snapshot of user details at the time of booking
  guestName: { type: String, required: true },
  guestEmail: { type: String, required: true },
  guestPhone: { type: String, required: true },

  // Snapshot of booking details
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  numberOfNights: { type: Number, required: true },
  guests: { type: Number, required: true },
  rooms: { type: Number, required: true },
  pets: { type: Boolean, default: false },
  
  totalAmount: { type: Number, required: true },
  
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled'],
    default: 'Pending',
  },
}, {
  timestamps: true,
});

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;