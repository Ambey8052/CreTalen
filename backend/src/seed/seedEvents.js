// npm run seed: writes the four starter events (placeholders the client must confirm) into MongoDB.
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Event from '../models/Event.js';

const events = [
  { slug: 'reel-rush', kind: 'Contest', title: 'Reel Rush', benefit: 'The best 30-second Reel wins a free month of Reel and Shorts editing.', price: 499, priceNote: 'entry', doodle: 'reel', sortOrder: 1 },
  { slug: 'local-shoutout-week', kind: 'Collab event', title: 'Local Shoutout Week', benefit: 'Meet cafes, salons and clinics that pay cash for posts. No commission on your first deal.', price: 0, priceNote: 'to join', doodle: 'shop', sortOrder: 2 },
  { slug: 'studio-3-for-2', kind: 'Promotion', title: 'Studio 3-for-2', benefit: 'Book three hours in a soundproofed set corner and pay for two.', price: 1499, priceNote: '3 hours', doodle: 'studio', sortOrder: 3 },
  { slug: 'dub-it-challenge', kind: 'Promotion', title: 'Dub It Challenge', benefit: 'Your first video dubbed into Hindi or Tamil at a launch price.', price: 899, priceNote: 'first video', doodle: 'dub', sortOrder: 4 },
];

await connectDB(process.env.MONGO_URI);
for (const e of events) await Event.updateOne({ slug: e.slug }, { $set: e }, { upsert: true });
console.log(`Seeded ${events.length} events.`);
await mongoose.disconnect();
