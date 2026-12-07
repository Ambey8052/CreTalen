import { request } from './api';

// Model: live contests, promotions and collab events.
// The API (GET /api/events) is the source; FALLBACK_EVENTS is what the page shows before it answers,
// or when the API is not running. Names and prices are placeholders the client must confirm.
export const FALLBACK_EVENTS = [
  { slug: 'reel-rush', kind: 'Contest', title: 'Reel Rush', benefit: 'The best 30-second Reel wins a free month of Reel and Shorts editing.', price: 499, priceNote: 'entry', doodle: 'reel' },
  { slug: 'local-shoutout-week', kind: 'Collab event', title: 'Local Shoutout Week', benefit: 'Meet cafes, salons and clinics that pay cash for posts. No commission on your first deal.', price: 0, priceNote: 'to join', doodle: 'shop' },
  { slug: 'studio-3-for-2', kind: 'Promotion', title: 'Studio 3-for-2', benefit: 'Book three hours in a soundproofed set corner and pay for two.', price: 1499, priceNote: '3 hours', doodle: 'studio' },
  { slug: 'dub-it-challenge', kind: 'Promotion', title: 'Dub It Challenge', benefit: 'Your first video dubbed into Hindi or Tamil at a launch price.', price: 899, priceNote: 'first video', doodle: 'dub' },
];

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

/** The price as the card prints it: "Free" or "₹1,499". */
export function formatPrice(price) {
  return !price ? 'Free' : rupees.format(price);
}

export async function fetchActiveEvents(signal) {
  const { data } = await request('/events', { signal });
  return Array.isArray(data) && data.length ? data : FALLBACK_EVENTS;
}
