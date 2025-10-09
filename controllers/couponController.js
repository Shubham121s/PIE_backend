import Coupon from '../models/Coupon.js';
import Hotel from '../models/Hotel.js';

// @desc    Admin creates a new coupon
// @route   POST /api/coupons
export const createCoupon = async (req, res, next) => {
  try {
    const { code, discount, discountType, expirationDate, isValid,description, hotelIds } = req.body;

    const newCoupon = await Coupon.create({
      code, discount, discountType, expirationDate, isValid,description
    });

    // If hotel IDs are provided, link the coupon to those hotels
    if (hotelIds && hotelIds.length > 0) {
      await Hotel.updateMany(
        { _id: { $in: hotelIds } },
        { $addToSet: { coupons: newCoupon._id } } // $addToSet prevents duplicates
      );
    }

    res.status(201).json(newCoupon);
  } catch (error) {
    next(error);
  }
};

// @desc    Admin gets all coupons
// @route   GET /api/coupons
export const getAllCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.status(200).json(coupons);
  } catch (error) {
    next(error);
  }
};

// @desc    Admin updates a coupon
// @route   PUT /api/coupons/:id
export const updateCoupon = async (req, res, next) => {
  try {
    const updatedCoupon = await Coupon.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json(updatedCoupon);
  } catch (error) {
    next(error);
  }
};

// @desc    Admin deletes a coupon
// @route   DELETE /api/coupons/:id
export const deleteCoupon = async (req, res, next) => {
  try {
    // First, remove the coupon reference from all hotels
    await Hotel.updateMany(
      { coupons: req.params.id },
      { $pull: { coupons: req.params.id } }
    );
    // Then, delete the coupon itself
    await Coupon.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Coupon has been deleted.' });
  } catch (error) {
    next(error);
  }
};