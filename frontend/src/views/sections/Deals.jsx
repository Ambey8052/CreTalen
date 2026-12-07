import { DEALS } from '../../models/siteContent';

// services-list: the money services beside one photograph of a brand collaboration.
export default function Deals() {
  return (
    <section className="section" id="deals" aria-labelledby="deals-h">
      <div className="wrap grid grid--top">
        <div className="span-5">
          <div className="section-head">
            <h2 id="deals-h">{DEALS.title}</h2>
            <p>{DEALS.intro}</p>
          </div>
          <ul className="rows">
            {DEALS.rows.map((r) => (
              <li key={r.name}><span className="rows__name">{r.name}</span><p>{r.line}</p><span className="rows__value">{r.value}</span></li>
            ))}
          </ul>
        </div>
        <div className="frame frame--photo span-6 start-7 tw:aspect-square!">
          <img className="frame__img" src={DEALS.img} alt={DEALS.alt} loading="lazy" />
        </div>
      </div>
    </section>
  );
}
