import { request } from './api';

// Model: a creator call request, its fields and how it is saved (POST /api/bookings).
// The field list drives the form view; the same rules are checked again on the server.
export const BOOKING_FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', required: true, error: 'Write the name we should use on the call.' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', inputMode: 'email', required: true, error: 'Write an email address with an @, like name@example.com.' },
  { name: 'page', label: 'Your page or channel', type: 'text', autoComplete: 'off', required: true, error: 'Write your Instagram or YouTube handle.' },
  { name: 'followers', label: 'Followers', type: 'text', autoComplete: 'off', inputMode: 'numeric', required: true, pattern: '[0-9,. kK]+', error: 'Write your follower count as a number.' },
  { name: 'help', label: 'What should we take off your plate', type: 'text', autoComplete: 'off', required: false, error: 'Write the task you want to hand off.' },
];

/** "45k", "45,000" or "45000" as a whole number. */
export function parseFollowers(value) {
  const v = String(value).trim().toLowerCase().replace(/[, ]/g, '');
  const n = v.endsWith('k') ? parseFloat(v) * 1000 : parseFloat(v);
  return Number.isFinite(n) ? Math.round(n) : NaN;
}

export function toPayload(form) {
  const fd = new FormData(form);
  return {
    name: String(fd.get('name') || '').trim(),
    email: String(fd.get('email') || '').trim(),
    page: String(fd.get('page') || '').trim(),
    followers: parseFollowers(fd.get('followers')),
    help: String(fd.get('help') || '').trim(),
  };
}

export function createBooking(payload) {
  return request('/bookings', { method: 'POST', body: payload });
}
