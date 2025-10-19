import City from '../models/City.js';

// @desc    Get all cities, optionally filtered by the first letter
// @route   GET /api/cities
// @access  Public
export const getAllCities = async (req, res, next) => {
  try {
    const { startsWith } = req.query;
    const query = { isActive: true };

    if (startsWith) {
      // Filter cities that start with the given letter (case-insensitive)
      query.name = { $regex: `^${startsWith}`, $options: 'i' };
    }

    const cities = await City.find(query).sort({ name: 1 }); // Sort alphabetically
    res.status(200).json(cities);
  } catch (error) {
    next(error);
  }
};

// @desc    Search for cities based on user input (for autocomplete)
// @route   GET /api/cities/search
// @access  Public
export const searchCities = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query || query.length < 2) {
      return res.json([]);
    }
    // Use the text index for a fast search
    const cities = await City.find({ $text: { $search: query }, isActive: true })
      .limit(10); // Limit to 10 suggestions
      
    res.status(200).json(cities);
  } catch (error) {
    next(error);
  }
};

// --- ADMIN FUNCTIONS ---

// @desc    Admin adds a new city
// @route   POST /api/cities
// @access  Private/Admin
export const addCity = async (req, res, next) => {
  try {
    const { name, state, country } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'City name is required' });
    }
    const newCity = await City.create({ name, state, country });
    res.status(201).json(newCity);
  } catch (error) {
    next(error);
  }
};

// @desc    Admin deletes a city
// @route   DELETE /api/cities/:id
// @access  Private/Admin
export const deleteCity = async (req, res, next) => {
  try {
    await City.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'City deleted successfully' });
  } catch (error) {
    next(error);
  }
};