import Event from '../models/Event.js';

const PUBLIC_FIELDS = 'slug kind title benefit price priceNote doodle endsAt -_id';

// GET /api/events: the events running now, in their set order.
export async function listActiveEvents(_req, res) {
  const now = new Date();
  const data = await Event.find({ active: true, $or: [{ endsAt: null }, { endsAt: { $exists: false } }, { endsAt: { $gt: now } }] })
    .sort({ sortOrder: 1, createdAt: 1 })
    .select(PUBLIC_FIELDS)
    .lean();
  res.json({ data });
}

// GET /api/events/:slug
export async function getEvent(req, res) {
  const data = await Event.findOne({ slug: req.params.slug, active: true }).select(PUBLIC_FIELDS).lean();
  if (!data) return res.status(404).json({ message: 'Event not found' });
  res.json({ data });
}
