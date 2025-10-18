import HotelSearchHistory from "../models/HotelSearchHistory.js";

// @desc    Save a hotel search history
// @route   POST /api/search-history
// @access  Public / Optional Auth
export const saveHotelSearch = async (req, res, next) => {
  try {
    // 1. Add 'pets' to the destructuring
    const { location, checkInDate, checkOutDate, guests, rooms, pets, resultsCount } = req.body;
    
    const userId = req.user ? req.user.id : null; 
    
    const history = await HotelSearchHistory.create({
      userId,
      location,
      checkInDate,
      checkOutDate,
      guests,
      rooms,
      pets, // 2. Add 'pets' to the data being saved
      resultsCount,
    });

    res.status(201).json({ success: true, data: history });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all hotel search history (for Admin)
// @route   GET /api/search-history
// @access  Private/Admin
export const getHotelSearchHistory = async (req, res, next) => {
  try {
    const history = await HotelSearchHistory.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });
      
    res.json({ success: true, data: history });
  } catch (err) {
    next(err);
  }
};