import { LIVE } from '../../models/siteContent';
import { useEventsController } from '../../controllers/useEventsController';
import Doodle from '../components/Doodle';

// Live contests, promotions and collab events: the benefit and the price only, cards from the API.
// Four-up at 1440, two-up below 1024 (the kit's span classes are unlayered, hence the ! utilities).
export default function LiveEvents() {
  const { cards } = useEventsController();
  return (
    <section className="section tw:[--hm:2]" id="live" aria-labelledby="live-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="live-h">{LIVE.title} <span className="muted">{LIVE.titleMuted}</span></h2>
          <p>{LIVE.intro}</p>
        </div>
        <div className="grid tw:max-sm:grid-cols-2!">
          {cards.map((c) => (
            <article key={c.slug} className="card card--plan span-3 tw:max-lg:col-span-6! tw:max-sm:col-auto! tw:max-sm:p-4!">
              <Doodle name={c.doodle} />
              <p className="t-label muted">{c.kind}</p>
              <h3>{c.title}</h3>
              <p>{c.benefit}</p>
              <p className="price tw:mt-auto!" data-assumed>
                <span className="t-stat">{c.priceText}</span>
                <span className="t-small muted">{c.priceNote}</span>
              </p>
              <a className="btn btn--secondary tw:max-sm:px-3!" href="#book">{LIVE.action}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
