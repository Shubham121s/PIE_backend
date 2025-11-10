import Hotel from '../models/Hotel.js';

// Admin creates a new hotel
// (No change needed - req.body will automatically include state and city)
export const createHotel = async (req, res, next) => {
  try {
    const newHotel = new Hotel(req.body);
    const savedHotel = await newHotel.save();
    res.status(201).json(savedHotel);
  } catch (error) {
    next(error);
  }
};

// --- PUBLIC: Sirf Published hotels dikhata hai ---
// --- UPDATED ---
export const getAllHotels = async (req, res, next) => {
  try {
    // Destructuring mein 'state' aur 'location' add kiye
    const { 
      minPrice, maxPrice, 
      city, state, location, // <-- Updated logic
      collections, categories, 
      sortBy, petsAllowed 
    } = req.query;

    // Public query hamesha 'isPublished: true' se shuru hoti hai
    const query = { isPublished: true };

    // --- Search Logic Updated ---
    // Ab 'city' query naye 'city' field ko search karega
    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }
    // Naya: State se search
    if (state) {
      query.state = { $regex: state, $options: 'i' };
    }
    // Naya: Location (locality) se search
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    // --- End of Search Logic Update ---

    if (minPrice && maxPrice) {
      query.originalPrice = {
        $gte: Number(minPrice) || 0,
        $lte: Number(maxPrice) || Infinity
      };
    }
    if (collections) {
      query.collections = { $in: collections.split(',') };
    }
    if (categories) {
      query.categories = { $in: categories.split(',') };
    }
    if (petsAllowed === 'true') {
      query.petsAllowed = true;
    }

    let sortOptions = {};
    if (sortBy === 'rating') {
      sortOptions.rating = -1;
    } else if (sortBy === 'price_asc') {
      sortOptions.originalPrice = 1;
    } else {
      sortOptions.createdAt = -1;
    }

    const hotels = await Hotel.find(query).sort(sortOptions);
    res.status(200).json(hotels);
  } catch (error) {
    next(error);
  }
};

// --- PUBLIC: Sirf Published hotel ko ID se dikhata hai ---
// (No change needed)
export const getHotelById = async (req, res, next) => {
  try {
    const hotel = await Hotel.findOne({
      _id: req.params.id,
      isPublished: true
    }).populate('coupons');

    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }
    res.status(200).json(hotel);
  } catch (error) {
    next(error);
  }
};

// --- ADMIN: Saare hotels (published/unpublished) dikhata hai ---
// (No change needed - This is INTENTIONAL)
// Aapka ManageHotelsPage.js frontend issi function pe depend karta hai
// Taa-ki woh saare hotels fetch karke client-side par filter kar sake.
export const getAllHotelsAdmin = async (req, res, next) => {
  try {
    // Yahaan koi filter nahi hai, sabhi hotels fetch karein
    const hotels = await Hotel.find().sort({ createdAt: -1 });
    res.status(200).json(hotels);
  } catch (error) {
    next(error);
  }
};

// --- ADMIN: Hotel ko ID se fetch karein (edit karne ke liye) ---
// (No change needed)
export const getHotelByIdAdmin = async (req, res, next) => {
  try {
    // Admin unpublished hotel ko bhi dekh sakta hai
    const hotel = await Hotel.findById(req.params.id).populate('coupons');

    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }
    res.status(200).json(hotel);
  } catch (error) {
    next(error);
  }
};

// Admin updates a hotel
// (No change needed - $set: req.body will handle new fields)
export const updateHotel = async (req, res, next) => {
  try {
    if (!req.body.coupons) {
      req.body.coupons = [];
    }

    const updatedHotel = await Hotel.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    res.status(200).json(updatedHotel);
  } catch (error)
 {
    next(error);
  }
};

// Admin deletes a hotel
// (No change needed)
export const deleteHotel = async (req, res, next) => {
  try {
    await Hotel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Hotel has been deleted.' });
  } catch (error) {
    next(error);
  }
};

// --- Utility Functions (for Public Search) ---

// Get all unique hotel locations (jaise "Park Street", "Koramangala")
// (Original function - No change)
export const getUniqueLocations = async (req, res, next) => {
  try {
    const locations = await Hotel.distinct('location', { isPublished: true });
    res.status(200).json(locations);
  } catch (error) {
    next(error);
  }
};

// --- NEW FUNCTION ---
// Get all unique cities (jaise "Kolkata", "Bangalore")
export const getUniqueCities = async (req, res, next) => {
  try {
    const cities = await Hotel.distinct('city', { isPublished: true });
    res.status(200).json(cities);
  } catch (error) {
    next(error);
  }
};

// --- NEW FUNCTION ---
// Get all unique states (jaise "West Bengal", "Karnataka")
export const getUniqueStates = async (req, res, next) => {
  try {
    const states = await Hotel.distinct('state', { isPublished: true });
    res.status(200).json(states);
  } catch (error) {
    next(error);
  }
};