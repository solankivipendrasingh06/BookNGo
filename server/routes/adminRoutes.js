import express from 'express';
import Booking from '../models/Booking.js';
import Show from '../models/Show.js';
import User from '../models/User.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
router.use(requireAuth, requireAdmin);
router.get('/dashboard', async (req, res, next) => {
  try {
    const [bookings, shows, totalUsers] = await Promise.all([
      Booking.find({}).populate({ path: 'showId', populate: { path: 'movieId' } }).lean(),
      Show.find({ showDateTime: { $gte: new Date() } }).populate('movieId').lean(),
      User.countDocuments(),
    ]);
    res.json({
      success: true,
      dashboard: {
        totalBookings: bookings.length,
        totalRevenue: bookings.filter((item) => item.paymentStatus === 'paid').reduce((sum, item) => sum + item.totalAmount, 0),
        activeShows: shows,
        totalUsers,
      },
    });
  } catch (error) {
    next(error);
  }
});
router.post('/shows', async (req, res, next) => {
  try {
    const { movieId, showDateTime, ticketPrice } = req.body;
    if (!movieId || !showDateTime || !ticketPrice) return res.status(400).json({ success: false, message: 'Movie, date/time and price are required' });
    const show = await Show.create({ movieId, showDateTime: new Date(showDateTime), ticketPrice: Number(ticketPrice), occupiedSeats: {} });
    res.status(201).json({ success: true, show });
  } catch (error) {
    next(error);
  }
});
router.get('/bookings', async (req, res, next) => {
  try {
    const bookings = await Booking.find({}).populate('userId').populate({ path: 'showId', populate: { path: 'movieId' } }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, bookings });
  } catch (error) {
    next(error);
  }
});
export default router;
