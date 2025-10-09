import Hotel from '../models/Hotel.js';

// Admin creates a new hotel
// Mongoose automatically validates the 'amenities' enum list from your model.
export const createHotel = async (req, res, next) => {
  try {
    const newHotel = new Hotel(req.body);
    const savedHotel = await newHotel.save();
    res.status(201).json(savedHotel);
  } catch (error) {
    next(error);
  }
};

// Fetch all hotels with filtering (for users)
export const getAllHotels = async (req, res, next) => {
  try {
    const { minPrice, maxPrice, city, collections, categories, sortBy } = req.query;
    const query = {};

    if (city) {
      query.location = { $regex: city, $options: 'i' };
    }
    
    
    if (minPrice && maxPrice) {
      query.originalPrice = { $gte: minPrice, $lte: maxPrice };
    }
    
    if (collections) {
      query.collections = { $in: collections.split(',') };
    }
    if (categories) {
        query.categories = { $in: categories.split(',') };
    }

    let sortOptions = {};
    if (sortBy === 'rating') {
      sortOptions.rating = -1;
    } else if (sortBy === 'price_asc') {
      sortOptions.originalPrice = 1;
    }

    const hotels = await Hotel.find(query).sort(sortOptions);
    res.status(200).json(hotels);
  } catch (error) {
    next(error);
  }
};

// --- UPDATED: Get a single hotel by ID ---
export const getHotelById = async (req, res, next) => {
    try {
        // Use .populate('coupons') to fetch the full coupon details
        const hotel = await Hotel.findById(req.params.id).populate('coupons');
        
        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }
        res.status(200).json(hotel);
    } catch (error) {
        next(error);
    }
};

// --- UPDATED: Admin updates a hotel ---
export const updateHotel = async (req, res, next) => {
  try {
    // Added a check to handle empty coupon arrays correctly
    if (!req.body.coupons) {
      req.body.coupons = [];
    }
    
    const updatedHotel = await Hotel.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json(updatedHotel);
  } catch (error) {
    next(error);
  }
};

// Admin deletes a hotel
export const deleteHotel = async (req, res, next) => {
  try {
    await Hotel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Hotel has been deleted.' });
  } catch (error) {
    next(error);
  }
};


// @desc    Get all unique hotel locations
// @route   GET /api/hotels/locations
// @access  Public
export const getUniqueLocations = async (req, res, next) => {
  try {
    // This finds the 'location' field and returns only the unique values
    const locations = await Hotel.distinct('location');
    res.status(200).json(locations);
  } catch (error) {
    next(error);
  }
};