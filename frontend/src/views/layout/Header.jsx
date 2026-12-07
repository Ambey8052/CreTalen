import { BRAND, NAV_LINKS, NAV_MENU_CARDS } from '../../models/siteContent';

// nav-split: the words left, the logo in the middle, the main action right. system.js runs the menu and the phone sheet.
export default function Header() {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#deals">
              Services{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {NAV_MENU_CARDS.map((c) => (
                  <a key={c.href} className="menu-card span-4" href={c.href}>
                    <div className="panel"><img className="frame__img" src={c.img} alt={c.alt} loading="lazy" /></div>
                    <span className="t-card">{c.title}</span>
                    <span className="t-small muted">{c.line}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          {NAV_LINKS.map((l) => (
            <div key={l.href} className="nav__item"><a className="nav__link" href={l.href}>{l.label}</a></div>
          ))}
        </nav>
        <a className="nav__logo" href="#top">
          <img src={BRAND.logo} alt={`${BRAND.name} home`} width={BRAND.logoSize.width} height={BRAND.logoSize.height} className="tw:block! tw:h-11! tw:w-auto!" />
        </a>
        <div className="nav__actions">
          <a className="btn btn--primary" href={BRAND.mainActionHref}>{BRAND.mainAction}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
