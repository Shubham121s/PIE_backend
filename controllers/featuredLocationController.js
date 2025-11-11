import FeaturedLocation from '../models/FeaturedLocation.js';

// --- PUBLIC ---
// Yeh function aapka React Header call karega
export const getPublicFeaturedLocations = async (req, res, next) => {
  try {
    const locations = await FeaturedLocation.find({ isPublished: true })
                                            .sort({ order: 1 }); // Order ke hisaab se sort karein
    res.status(200).json(locations);
  } catch (error) {
    next(error);
  }
};

// --- ADMIN ---
// Admin ke liye saare locations laane ke liye (published/unpublished)
export const getAllFeaturedLocationsAdmin = async (req, res, next) => {
  try {
    const locations = await FeaturedLocation.find().sort({ order: 1 });
    res.status(200).json(locations);
  } catch (error) {
    next(error);
  }
};

// Admin naya location create karega
export const createFeaturedLocation = async (req, res, next) => {
  try {
    const newLocation = new FeaturedLocation(req.body);
    const savedLocation = await newLocation.save();
    res.status(201).json(savedLocation);
  } catch (error) {
    next(error);
  }
};

// Admin location ko update karega (localities add/remove, order change)
export const updateFeaturedLocation = async (req, res, next) => {
  try {
    const updatedLocation = await FeaturedLocation.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    res.status(200).json(updatedLocation);
  } catch (error) {
    next(error);
  }
};

// Admin location ko delete karega
export const deleteFeaturedLocation = async (req, res, next) => {
  try {
    await FeaturedLocation.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Featured location has been deleted.' });
  } catch (error) {
    next(error);
  }
};


// Admin: ID se ek location fetch karein (edit karne ke liye)
export const getFeaturedLocationByIdAdmin = async (req, res, next) => {
  try {
    const location = await FeaturedLocation.findById(req.params.id);

    if (!location) {
      return res.status(404).json({ message: 'Featured location not found' });
    }
    res.status(200).json(location);
  } catch (error) {
    next(error);
  }
};