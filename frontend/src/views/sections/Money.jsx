import { MONEY } from '../../models/siteContent';

// dark-band: the one section on the inverse (light) ground.
export default function Money() {
  return (
    <section className="section ground-inverse" id="money" aria-labelledby="money-h">
      <div className="wrap grid grid--top">
        <div className="span-5">
          <div className="section-head">
            <h2 id="money-h">{MONEY.title}</h2>
            <p>{MONEY.intro}</p>
          </div>
          <ul className="rows">
            {MONEY.rows.map((r) => (
              <li key={r.name}><span className="rows__name">{r.name}</span><span className="rows__value">{r.value}</span></li>
            ))}
          </ul>
        </div>
        <div className="frame frame--photo span-6 start-7 tw:aspect-square!">
          <img className="frame__img" src={MONEY.img} alt={MONEY.alt} loading="lazy" />
        </div>
      </div>
    </section>
  );
}
