// Model layer: the one HTTP client every model uses to reach the Express API (backend/).
// In development Vite proxies /api to http://localhost:5000; in production set VITE_API_URL.
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export async function request(path, { method = 'GET', body, signal } = {}) {
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    signal,
    headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { /* an empty or non-JSON answer */ }
  if (!res.ok) throw new ApiError(data?.message || `Request failed (${res.status})`, res.status, data?.errors);
  return data;
}
