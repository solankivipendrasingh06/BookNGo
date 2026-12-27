import crypto from 'crypto';
import express from 'express';
import axios from 'axios';
import Booking from '../models/Booking.js';
import Show from '../models/Show.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

const lockSeatsAtomically = async (showId, seats, userId) => {
  const uniqueSeats = [...new Set(seats)];
  const availabilityFilter = { _id: showId };
  const seatUpdates = {};

  for (const seat of uniqueSeats) {
    availabilityFilter[`occupiedSeats.${seat}`] = { $exists: false };
    seatUpdates[`occupiedSeats.${seat}`] = String(userId);
  }

  return Show.findOneAndUpdate(
    availabilityFilter,
    { $set: seatUpdates },
    { new: true },
  );
};

const releaseSeatsAtomically = async (showId, seats) => {
  const unsetFields = {};
  for (const seat of seats) {
    unsetFields[`occupiedSeats.${seat}`] = '';
  }
  await Show.findByIdAndUpdate(showId, { $unset: unsetFields });
};

router.post('/create-order', requireAuth, async (req, res, next) => {
  try {
    const { showId, seats } = req.body;
    if (!showId || !Array.isArray(seats) || !seats.length) {
      return res.status(400).json({ success: false, message: 'Show and seats are required' });
    }
    if (seats.length > 5) {
      return res.status(400).json({ success: false, message: 'Maximum 5 seats per booking' });
    }

    const show = await lockSeatsAtomically(showId, seats, req.user._id);
    if (!show) {
      const exists = await Show.exists({ _id: showId });
      if (!exists) return res.status(404).json({ success: false, message: 'Show not found' });
      return res.status(409).json({ success: false, message: 'One or more selected seats are already occupied' });
    }

    const totalAmount = show.ticketPrice * seats.length;
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    let order;
    if (keyId && keySecret && !keyId.includes('replace_me')) {
      try {
        const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
        const { data } = await axios.post(
          'https://api.razorpay.com/v1/orders',
          {
            amount: Math.round(totalAmount * 100),
            currency: 'INR',
            receipt: `bookngo_${Date.now()}`,
          },
          { headers: { Authorization: `Basic ${auth}` } },
        );
        order = data;
      } catch (err) {
        await releaseSeatsAtomically(show._id, seats);
        return res.status(502).json({ success: false, message: 'Unable to initialize Razorpay order' });
      }
    } else {
      order = {
        id: `order_demo_${Date.now()}`,
        amount: Math.round(totalAmount * 100),
        currency: 'INR',
        demoMode: true,
      };
    }

    const booking = await Booking.create({
      userId: req.user._id,
      showId: show._id,
      seats,
      totalAmount,
      paymentStatus: 'pending',
      razorpayOrderId: order.id,
    });

    res.status(201).json({
      success: true,
      booking,
      order,
      keyId: keyId || 'rzp_test_demo',
    });
  } catch (error) {
    next(error);
  }
});

router.post('/verify-payment', requireAuth, async (req, res, next) => {
  try {
    const { bookingId, razorpay_order_id, razorpay_payment_id, razorpay_signature, demoMode } = req.body;
    const booking = await Booking.findOne({ _id: bookingId, userId: req.user._id });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    if (!demoMode) {
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      const expectedSignature = crypto
        .createHmac('sha256', keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      if (expectedSignature !== razorpay_signature) {
        return res.status(400).json({ success: false, message: 'Invalid payment signature' });
      }
    }

    booking.paymentStatus = 'paid';
    booking.razorpayPaymentId = razorpay_payment_id || `pay_demo_${Date.now()}`;
    await booking.save();

    res.json({ success: true, booking });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/cancel', requireAuth, async (req, res, next) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user._id });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.paymentStatus === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Booking is already cancelled' });
    }

    booking.paymentStatus = 'cancelled';
    await booking.save();
    await releaseSeatsAtomically(booking.showId, booking.seats);

    res.json({ success: true, booking });
  } catch (error) {
    next(error);
  }
});

// Direct booking fallback (kept for backwards compatibility)
router.post('/', requireAuth, async (req, res, next) => {
  try {
    const { showId, seats } = req.body;
    if (!showId || !Array.isArray(seats) || !seats.length) {
      return res.status(400).json({ success: false, message: 'Show and seats are required' });
    }
    const show = await lockSeatsAtomically(showId, seats, req.user._id);
    if (!show) {
      const exists = await Show.exists({ _id: showId });
      if (!exists) return res.status(404).json({ success: false, message: 'Show not found' });
      return res.status(409).json({ success: false, message: 'One or more selected seats are already occupied' });
    }
    const booking = await Booking.create({
      userId: req.user._id,
      showId: show._id,
      seats,
      totalAmount: show.ticketPrice * seats.length,
      paymentStatus: 'paid',
    });
    res.status(201).json({ success: true, booking });
  } catch (error) {
    next(error);
  }
});

export default router;
