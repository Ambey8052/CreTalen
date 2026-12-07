import { PROCESS } from '../../models/siteContent';

// pinned-chapters (the dealt moment): two screens, three steps, one picture each.
// moments.js holds the section and moves the step pictures into the frame on the right.
export default function Process() {
  return (
    <section className="section" id="how" style={{ '--h': 2, '--hm': 2 }} data-moment="pinned-chapters" aria-labelledby="how-h">
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="how-h">{PROCESS.title}</h2>
          <ol className="mo-pc__steps">
            {PROCESS.steps.map((s) => (
              <li key={s.title} className="mo-pc__step">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <figure className="mo-pc__visual"><img src={s.img} alt={s.alt} width={s.w} height={s.h} /></figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  );
}
