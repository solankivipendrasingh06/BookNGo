import express from 'express';
import Booking from '../models/Booking.js';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.get('/bookings', requireAuth, async (req, res, next) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate({ path: 'showId', populate: { path: 'movieId' } })
      .sort({ createdAt: -1 })
      .lean();
    res.json({ success: true, bookings });
  } catch (error) {
    next(error);
  }
});
router.post('/favorites', requireAuth, async (req, res, next) => {
  try {
    const { movieId } = req.body;
    const user = await User.findById(req.user._id);
    const exists = user.favorites.some((id) => String(id) === String(movieId));
    user.favorites = exists
      ? user.favorites.filter((id) => String(id) !== String(movieId))
      : [...user.favorites, movieId];
    await user.save();
    res.json({ success: true, favorites: user.favorites });
  } catch (error) {
    next(error);
  }
});
export default router;
