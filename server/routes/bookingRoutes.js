import express from 'express';
import Booking from '../models/Booking.js';
import Show from '../models/Show.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.post('/', requireAuth, async (req, res) => {
  try {
    const { showId, seats } = req.body;
    if (!showId || !Array.isArray(seats) || !seats.length) return res.status(400).json({ success: false, message: 'Show and seats are required' });
    const show = await Show.findById(showId);
    if (!show) return res.status(404).json({ success: false, message: 'Show not found' });
    const occupied = Object.fromEntries(show.occupiedSeats || []);
    const unavailable = seats.filter((seat) => occupied[seat]);
    if (unavailable.length) return res.status(409).json({ success: false, message: `Seats unavailable: ${unavailable.join(', ')}` });
    for (const seat of seats) show.occupiedSeats.set(seat, String(req.user._id));
    await show.save();
    const booking = await Booking.create({
      userId: req.user._id,
      showId: show._id,
      seats,
      totalAmount: show.ticketPrice * seats.length,
      paymentStatus: 'paid',
    });
    res.status(201).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
export default router;
