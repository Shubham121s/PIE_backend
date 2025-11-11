import Collection from '../models/Collection.js';

// --- PUBLIC ---
// Yeh function aapka React FilterSidebar call karega
export const getPublicCollections = async (req, res, next) => {
  try {
    const collections = await Collection.find({ isPublished: true })
                                        .sort({ order: 1 }); // Order ke hisaab se sort karein
    // Hum sirf naam ka array bhejenge, jo frontend ko chahiye
    res.status(200).json(collections.map(c => c.name));
  } catch (error) {
    next(error);
  }
};

// --- ADMIN ---
// Admin ke liye saare collections laane ke liye (published/unpublished)
export const getAllCollectionsAdmin = async (req, res, next) => {
  try {
    const collections = await Collection.find().sort({ order: 1 });
    res.status(200).json(collections);
  } catch (error) {
    next(error);
  }
};

// Admin: ID se ek collection fetch karein (edit karne ke liye)
export const getCollectionByIdAdmin = async (req, res, next) => {
  try {
    const collection = await Collection.findById(req.params.id);
    if (!collection) {
      return res.status(404).json({ message: 'Collection not found' });
    }
    res.status(200).json(collection);
  } catch (error) {
    next(error);
  }
};

// Admin naya collection create karega
export const createCollection = async (req, res, next) => {
  try {
    const newCollection = new Collection(req.body);
    const savedCollection = await newCollection.save();
    res.status(201).json(savedCollection);
  } catch (error) {
    next(error);
  }
};

// Admin collection ko update karega
export const updateCollection = async (req, res, next) => {
  try {
    const updatedCollection = await Collection.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    res.status(200).json(updatedCollection);
  } catch (error) {
    next(error);
  }
};

// Admin collection ko delete karega
export const deleteCollection = async (req, res, next) => {
  try {
    await Collection.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Collection has been deleted.' });
  } catch (error) {
    next(error);
  }
};