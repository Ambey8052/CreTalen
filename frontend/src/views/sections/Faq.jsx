import { FAQ } from '../../models/siteContent';

// faq: every answer open, no accordion.
export default function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap grid grid--top">
        <div className="span-5">
          <div className="section-head">
            <h2 id="faq-h">{FAQ.title}</h2>
            <p>{FAQ.intro}</p>
          </div>
          <a className="link" href="#book">{FAQ.link}</a>
        </div>
        <div className="faq span-6 start-7">
          {FAQ.items.map((it) => (
            <div key={it.q} className="faq__item"><h3>{it.q}</h3><p>{it.a}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
