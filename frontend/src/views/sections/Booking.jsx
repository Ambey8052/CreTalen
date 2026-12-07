import { BOOKING, BRAND } from '../../models/siteContent';
import { BOOKING_FIELDS } from '../../models/bookingModel';
import { useBookingController } from '../../controllers/useBookingController';

// booking-form: the page's one task. The kit checks the fields (form.form); the controller sends them to the API.
export default function Booking() {
  const { onSubmit, status, sending } = useBookingController(BOOKING.sent);
  return (
    <section className="section g2m" id="book" aria-labelledby="book-h">
      <div className="wrap grid grid--top">
        <div className="span-5">
          <div className="section-head">
            <h2 id="book-h">{BOOKING.title}</h2>
            <p>{BOOKING.intro}</p>
          </div>
          <p className="t-label muted">{BOOKING.platformsLabel}</p>
          <div className="ic-chip-row tw:mt-3">
            {BOOKING.platforms.map((p) => (
              <span key={p.name} className="ic-chip ic-chip--lg"><img className="ic" src={p.icon} alt="" width="22" height="22" />{p.name}</span>
            ))}
          </div>
          <img src={BOOKING.img} alt={BOOKING.alt} loading="lazy" className="tw:block tw:w-full tw:aspect-video tw:object-cover tw:rounded-[var(--r-lg)] tw:mt-6" />
        </div>
        <div className="span-6 start-7">
          <form className="form tw:bg-[var(--surface)] tw:p-12 tw:max-sm:p-6 tw:rounded-[var(--r-lg)]" method="post" noValidate onSubmit={onSubmit}>
            {BOOKING_FIELDS.map((f) => (
              <div key={f.name} className="field">
                <label htmlFor={`f-${f.name}`}>{f.label}</label>
                <input
                  id={`f-${f.name}`}
                  name={f.name}
                  type={f.type}
                  autoComplete={f.autoComplete}
                  inputMode={f.inputMode}
                  pattern={f.pattern}
                  required={f.required}
                  aria-describedby={`f-${f.name}-err`}
                />
                <p className="field__error" id={`f-${f.name}-err`} hidden>{f.error}</p>
              </div>
            ))}
            <div className="btn-row">
              <button className="btn btn--primary" type="submit" disabled={sending} aria-busy={sending || undefined}>{BRAND.mainAction}</button>
            </div>
            <p className="form__status" role="status" data-form-status>{status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
