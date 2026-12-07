import { STUDIO } from '../../models/siteContent';

// The studio pair as a picture wall, line to line with a 2px gap (4:5 on a tablet, stacked on a phone).
export default function Studio() {
  return (
    <section className="section" id="studio" aria-labelledby="studio-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="studio-h">{STUDIO.title}</h2>
          <p>{STUDIO.intro}</p>
        </div>
        <div className="tw:grid tw:grid-cols-2 tw:max-sm:grid-cols-1 tw:gap-[2px] tw:overflow-hidden tw:rounded-[var(--r-lg)]">
          {STUDIO.photos.map((p) => (
            <img key={p.img} src={p.img} alt={p.alt} loading="lazy" className="tw:block tw:w-full tw:object-cover tw:aspect-[4/3] tw:sm:max-lg:aspect-[4/5]" />
          ))}
        </div>
      </div>
    </section>
  );
}
