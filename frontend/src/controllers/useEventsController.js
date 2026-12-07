import { useEffect, useState } from 'react';
import { FALLBACK_EVENTS, fetchActiveEvents, formatPrice } from '../models/eventModel';

// Controller: loads the live events from the API and hands the view ready-to-print cards.
// The fallback list shows at once, so the section never renders empty while the API answers.
export function useEventsController() {
  const [events, setEvents] = useState(FALLBACK_EVENTS);
  const [source, setSource] = useState('fallback');

  useEffect(() => {
    const ctrl = new AbortController();
    fetchActiveEvents(ctrl.signal)
      .then((list) => { setEvents(list); setSource('api'); })
      .catch((e) => { if (e.name !== 'AbortError') console.info('events: API not reachable, showing the built-in list'); });
    return () => ctrl.abort();
  }, []);

  const cards = events.map((e) => ({ ...e, priceText: formatPrice(e.price) }));
  return { cards, source };
}
