import { Review } from "../models/Review.js";

export const createReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const userId = req.user.id; 

    if (!rating || !comment) {
      return res.status(400).json({ message: "Rating & comment required" });
    }

    const review = await Review.create({
      user: userId,
      rating,
      comment,
    });

    res.status(201).json({ message: "Review added", review });
  } catch (error) {
    next(error);
  }
};

export const getAllReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find().populate("user", "name email");
    res.json({ reviews });
  } catch (error) {
    next(error);
  }
};

