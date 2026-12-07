import mongoose from 'mongoose';

// A creator call request from the site's booking form.
const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Write the name we should use on the call.'], trim: true, maxlength: 120 },
    email: {
      type: String,
      required: [true, 'Write an email address with an @, like name@example.com.'],
      trim: true,
      lowercase: true,
      maxlength: 200,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Write an email address with an @, like name@example.com.'],
    },
    page: { type: String, required: [true, 'Write your Instagram or YouTube handle.'], trim: true, maxlength: 200 },
    followers: { type: Number, cast: 'Write your follower count as a number.', required: [true, 'Write your follower count as a number.'], min: [0, 'Write your follower count as a number.'] },
    help: { type: String, trim: true, maxlength: 1000, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'booked', 'closed'], default: 'new' },
  },
  { timestamps: true },
);

export default mongoose.model('Booking', bookingSchema);
