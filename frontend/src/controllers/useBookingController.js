import { useCallback, useRef, useState } from 'react';
import { createBooking, toPayload } from '../models/bookingModel';

// Controller: sends the creator call form to the API.
// The design kit checks the fields first (labels, errors under each field, focus on the first);
// when it blocks the submit it calls preventDefault, and this handler leaves the form alone.
export function useBookingController(sentMessage) {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const busy = useRef(false);

  const onSubmit = useCallback(async (e) => {
    if (e.defaultPrevented || busy.current) return;
    e.preventDefault();
    const form = e.currentTarget;
    busy.current = true;
    setSending(true);
    const wait = setTimeout(() => setStatus('Sending'), 300);
    try {
      await createBooking(toPayload(form));
      clearTimeout(wait);
      form.reset();
      setStatus(sentMessage);
    } catch (err) {
      clearTimeout(wait);
      const first = err.details && Object.values(err.details)[0];
      setStatus(first || (err.status ? err.message : 'We could not send your request. Check your connection and try again; what you typed is still here.'));
    } finally {
      busy.current = false;
      setSending(false);
    }
  }, [sentMessage]);

  return { onSubmit, status, sending };
}
