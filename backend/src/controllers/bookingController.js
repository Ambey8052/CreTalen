import Booking from '../models/Booking.js';

// POST /api/bookings: save a creator call request.
export async function createBooking(req, res) {
  const { name, email, page, followers, help } = req.body ?? {};
  const booking = await Booking.create({ name, email, page, followers, help });
  res.status(201).json({ message: 'Your creator call request is in.', data: { id: booking._id } });
}

// GET /api/bookings: the newest requests first (for an admin tool; protect it before going live).
export async function listBookings(_req, res) {
  const data = await Booking.find().sort({ createdAt: -1 }).limit(200).lean();
  res.json({ data });
}
