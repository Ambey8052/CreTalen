import { createPortal } from 'react-dom';
import { BRAND } from '../../models/siteContent';

// The phone action bar. system.js looks for it as a direct child of <body>, so it renders through a portal.
export default function ActionBar() {
  return createPortal(
    <nav className="actionbar" aria-label="Quick actions">
      <a className="btn btn--primary" href={BRAND.mainActionHref}>{BRAND.mainAction}</a>
    </nav>,
    document.body,
  );
}
