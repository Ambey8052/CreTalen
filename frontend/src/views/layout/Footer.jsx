import { BRAND, CLOSING } from '../../models/siteContent';
import Arrow from '../components/Arrow';

// footer.closing: the close (close-type) and the link columns, one last screen.
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{CLOSING.title}</h2>
            <p>{CLOSING.line}</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href={BRAND.mainActionHref}>{BRAND.mainAction}<Arrow /></a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top">
                <img src={BRAND.logo} alt={`${BRAND.name} home`} width={BRAND.logoSize.width} height={BRAND.logoSize.height} loading="lazy" className="tw:block! tw:h-14! tw:w-auto!" />
              </a>
              <p className="footer__lede">{CLOSING.lede}</p>
            </div>
            {CLOSING.columns.map((col, i) => (
              <div key={col.title} className={`span-2 footer__col${i === 0 ? ' start-7' : ''}`}>
                <h3>{col.title}</h3>
                <ul>{col.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="footer__legal">
            <span>&copy; {year} {BRAND.name}</span>
            <span>Product names and logos are trademarks of their owners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
