import Booking from '../models/Booking.js';
import Hotel from '../models/Hotel.js';
import User from '../models/user.model.js'; // 1. Make sure User model is imported

// @desc    Create a new booking (for Users)
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res, next) => {
  try {
    const { hotelId, checkIn, checkOut, numberOfNights, guests, rooms, pets, guestName, guestEmail, guestPhone, totalAmount } = req.body;
    
    // req.user.id comes from your authMiddleware
    const userId = req.user.id || req.user._id;

    const newBooking = await Booking.create({
      user: userId,
      hotel: hotelId,
      checkIn, checkOut, numberOfNights, guests, rooms, pets,
      guestName, guestEmail, guestPhone,
      totalAmount,
      status: 'Pending' // Use the default 'Pending' status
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
    const userId = req.user.id || req.user._id;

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

// @desc    Admin creates a new booking (and new user if needed)
// @route   POST /api/bookings/admin/create
// @access  Private (Admin)
export const adminCreateBooking = async (req, res, next) => {
  try {
    const {
      hotel,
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

    // 1. Validation
    if (!hotel || !guestName || !guestPhone || !checkIn || !checkOut || !totalAmount) {
      return res.status(400).json({
        message: 'Missing required fields: hotel, guestName, guestPhone, checkIn, checkOut, totalAmount'
      });
    }

    // ✅ 2. Normalize phone number
    let formattedPhone = guestPhone;
    if (!formattedPhone.startsWith("+91")) {
      formattedPhone = `+91${formattedPhone}`;
    }

    // 3. Find or Create User
    let userToLink = await User.findOne({ phone: formattedPhone });

    if (!userToLink) {
      // If user doesn't exist, create a new one
      userToLink = await User.create({
        name: guestName,
        email: guestEmail || '', // Email optional
        phone: formattedPhone,
        createdByAdmin: true // optional field (add in schema if you want)
      });
    }

    // 4. Create Booking
    const newBooking = await Booking.create({
      hotel,
      user: userToLink._id,
      guestName,
      guestEmail,
      guestPhone: formattedPhone, // store normalized phone
      checkIn,
      checkOut,
      numberOfNights,
      guests,
      rooms,
      pets,
      totalAmount,
      status: status || 'Pending'
    });

    // 5. Return populated booking
    const populatedBooking = await Booking.findById(newBooking._id)
      .populate('user', 'name email phone')
      .populate('hotel', 'name');

    res.status(201).json(populatedBooking);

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