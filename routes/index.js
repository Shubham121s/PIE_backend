import express from "express";
import authRoutes from './auth.routes.js';
import reviewRoutes from "./reviewRoutes.js";
import adminRoutes from "./admin.routes.js";
import leadRoutes from './leadRoutes.js';
import consultationRoutes from './consultationRoutes.js';
import hotelRoutes from './hotelRoutes.js';
import couponRoutes from './couponRoutes.js';
import registrationRoutes from './registrationRoutes.js';
import hotelSearchHistoryRoutes from "./hotelSearchHistoryRoutes.js";
import photographerRoutes from './photographerRoutes.js';
import cityRoutes from './cityRoutes.js';
import bookingRoutes from './bookingRoutes.js';
import contactRoutes from './contactRoutes.js';
import blogRoutes from './blogRoutes.js';
import jobRoutes from './job.routes.js';
import jobApplicationRoutes from './jobApplicationRoutes.js';
import partnerLeadRoutes from './partnerLeadRoutes.js';
import locationRoutes from './locationRoutes.js';
import featuredLocationRoutes from './featuredLocationRoutes.js';
import collectionRoutes from './collectionRoutes.js';

const router = express.Router();
router.use(express.json());

router.use("/auth", authRoutes);
router.use("/reviews", reviewRoutes);
router.use("/admin", adminRoutes);
router.use("/leads", leadRoutes);
router.use('/consultations', consultationRoutes);
router.use('/hotels', hotelRoutes);
router.use('/coupons', couponRoutes);
router.use('/registrations', registrationRoutes);
router.use("/search-history", hotelSearchHistoryRoutes);
router.use('/photographer-applications', photographerRoutes);
router.use('/cities', cityRoutes);
router.use('/bookings', bookingRoutes);
router.use('/contact', contactRoutes);
router.use('/blog', blogRoutes);
router.use('/jobs', jobRoutes);
router.use('/job-applications', jobApplicationRoutes);
router.use('/partner-leads', partnerLeadRoutes);
router.use('/locations', locationRoutes);
router.use('/featured-locations', featuredLocationRoutes);
router.use('/collections', collectionRoutes);


export default router;
