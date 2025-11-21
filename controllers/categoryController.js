// backend/controllers/categoryController.js
import Category from '../models/Category.js';

// --- PUBLIC ---
// Frontend filter sidebar is function ko call karega
export const getPublicCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isPublished: true })
                                     .sort({ order: 1 }); // Order ke hisaab se sort
    // Sirf naam ka array return karein (e.g., ["OYO Rooms", "Premium"])
    res.status(200).json(categories.map(c => c.name));
  } catch (error) {
    next(error);
  }
};

// --- ADMIN ---
// Admin panel ke liye saari categories (published + unpublished)
export const getAllCategoriesAdmin = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ order: 1 });
    res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
};

// Admin: ID se single category fetch karein (Edit ke liye)
export const getCategoryByIdAdmin = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
};

// Admin: New Category Create
export const createCategory = async (req, res, next) => {
  try {
    const newCategory = new Category(req.body);
    const savedCategory = await newCategory.save();
    res.status(201).json(savedCategory);
  } catch (error) {
    next(error);
  }
};

// Admin: Update Category
export const updateCategory = async (req, res, next) => {
  try {
    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    res.status(200).json(updatedCategory);
  } catch (error) {
    next(error);
  }
};

// Admin: Delete Category
export const deleteCategory = async (req, res, next) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Category has been deleted.' });
  } catch (error) {
    next(error);
  }
};