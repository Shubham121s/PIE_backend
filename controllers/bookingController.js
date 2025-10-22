import Booking from '../models/Booking.js';
import Hotel from '../models/Hotel.js';

// @desc    Create a new booking (for Users)
// @route   POST /api/bookings
// @access  User (or Guest)
export const createBooking = async (req, res, next) => {
  try {
    const {
      hotelId,
      checkIn,
      checkOut,
      numberOfNights,
      guests,
      rooms,
      pets,
      guestName,
      guestEmail,
      guestPhone,
      totalAmount
    } = req.body;
    
    // ✅ Fix: Support both id and _id from req.user
    const userId = req.user ? (req.user.id || req.user._id) : null;

    const newBooking = await Booking.create({
      user: userId,
      hotel: hotelId,
      checkIn,
      checkOut,
      numberOfNights,
      guests,
      rooms,
      pets,
      guestName,
      guestEmail,
      guestPhone,
      totalAmount,
      status: 'Pending' // default status
    });

    res.status(201).json(newBooking);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all bookings for the logged-in user
// @route   GET /api/bookings/my-bookings
// @access  Private (User)
export const getMyBookings = async (req, res, next) => {
  try {
    // ✅ Use the same id fallback logic
    const userId = req.user ? (req.user.id || req.user._id) : null;

    const bookings = await Booking.find({ user: userId })
      .populate('hotel', 'name mainImage location')
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
};

// --- ADMIN CONTROLLERS ---

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings/admin/all
// @access  Private (Admin)
export const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('hotel', 'name')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
};

// @desc    Admin creates a new booking
// @route   POST /api/bookings/admin/create
// @access  Private (Admin)
export const adminCreateBooking = async (req, res, next) => {
  try {
    const {
      hotel,
      user,
      guestName,
      guestEmail,
      guestPhone,
      checkIn,
      checkOut,
      numberOfNights,
      guests,
      rooms,
      pets,
      totalAmount,
      status
    } = req.body;

    if (!hotel || !guestName || !checkIn || !checkOut || !totalAmount) {
      return res.status(400).json({
        message: 'Missing required fields: hotel, guestName, checkIn, checkOut, totalAmount'
      });
    }

    const newBooking = await Booking.create({
      hotel,
      user,
      guestName,
      guestEmail,
      guestPhone,
      checkIn,
      checkOut,
      numberOfNights,
      guests,
      rooms,
      pets,
      totalAmount,
      status
    });

    res.status(201).json(newBooking);
  } catch (error) {
    next(error);
  }
};

// @desc    Admin updates any part of a booking
// @route   PUT /api/bookings/admin/:id
// @access  Private (Admin)
export const adminUpdateBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json(booking);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a booking (Admin)
// @route   DELETE /api/bookings/admin/:id
// @access  Private (Admin)
export const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(200).json({ message: 'Booking deleted successfully' });
  } catch (error) {
    next(error);
  }
};



// @desc    Get single booking by ID (Admin)
// @route   GET /api/bookings/admin/:id
// @access  Private (Admin)
export const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('hotel', 'name')
      .populate('user', 'name email');
      
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(200).json(booking);
  } catch (error) {
    next(error);
  }
};