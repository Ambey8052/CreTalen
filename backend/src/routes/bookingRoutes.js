import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { createBooking, listBookings } from '../controllers/bookingController.js';

const router = Router();

// at most 10 requests per address in 15 minutes, against form spam
const submitLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-8', legacyHeaders: false, message: { message: 'Too many requests. Try again in a few minutes.' } });

router.post('/', submitLimit, createBooking);
// TODO before launch: put authentication in front of this route; it lists personal data.
if (process.env.NODE_ENV !== 'production') router.get('/', listBookings);

export default router;
