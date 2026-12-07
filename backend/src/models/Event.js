import mongoose from 'mongoose';

// A live contest, promotion or collab event shown in the site's Live section.
const eventSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    kind: { type: String, enum: ['Contest', 'Collab event', 'Promotion'], required: true },
    title: { type: String, required: true, trim: true, maxlength: 80 },
    benefit: { type: String, required: true, trim: true, maxlength: 200 },
    price: { type: Number, required: true, min: 0 },          // in rupees; 0 means free
    priceNote: { type: String, trim: true, maxlength: 40, default: '' },
    doodle: { type: String, enum: ['reel', 'shop', 'studio', 'dub'], default: 'reel' },
    active: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    endsAt: { type: Date },
  },
  { timestamps: true },
);

export default mongoose.model('Event', eventSchema);
