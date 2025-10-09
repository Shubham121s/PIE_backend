import express from 'express';
import {
  createCoupon,
  getAllCoupons,
  updateCoupon,
  deleteCoupon,
} from '../controllers/couponController.js';
import { adminAuth } from '../middlewares/adminAuth.js';


const router = express.Router();

// All coupon routes are for admins and should be protected
router.post('/',adminAuth,  createCoupon);
router.get('/',adminAuth,  getAllCoupons);
router.put('/:id',adminAuth,  updateCoupon);
router.delete('/:id',adminAuth,  deleteCoupon);

export default router;