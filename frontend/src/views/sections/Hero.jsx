import { BRAND, HERO } from '../../models/siteContent';
import Arrow from '../components/Arrow';

// The dealt photo hero: a full-bleed photograph, the words in a solid box on its calm left side.
export default function Hero() {
  return (
    <section className="hero hero--photo" data-enter data-calm="left" aria-labelledby="hero-h">
      <img
        className="hero__bg"
        src={HERO.img}
        alt={HERO.alt}
        style={{ '--ly-pos': '72% 40%', '--ly-pos-phone': '62% 35%' }}
        fetchPriority="high"
      />
      <div className="wrap"><div className="hero-text">
        <div className="hero__text">
          <h1 id="hero-h">{HERO.title}</h1>
          <p className="hero__lead">{HERO.lead}</p>
          <div className="btn-row">
            <a className="btn btn--primary" href={BRAND.mainActionHref}>{BRAND.mainAction}<Arrow /></a>
            <a className="btn btn--secondary" href={HERO.secondary.href}>{HERO.secondary.label}</a>
          </div>
        </div>
      </div></div>
    </section>
  );
}
