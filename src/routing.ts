/**
 * Small path router. On GitHub Pages the app is served from a sub-path
 * (`/margo-advisory/`) and the deploy workflow copies index.html to 404.html,
 * so a direct hit on /services/mutual-funds still boots the app.
 */
import { scrollToTarget } from './lib/scroll';

export const BASE = import.meta.env.BASE_URL; // '/' in dev, '/margo-advisory/' in CI

export type Route =
  | { page: 'home' }
  | { page: 'services' }
  | { page: 'service'; id: string }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'faq' }
  | { page: 'notfound' };

export function currentRoute(): Route {
  const path = window.location.pathname
    .slice(BASE.length - 1)
    .replace(/^\/+|\/+$/g, '');
  const [head, sub] = path.split('/');
  if (head === 'services' && sub && MOVED[sub]) {
    window.history.replaceState(window.history.state, '', href('/services/' + MOVED[sub]));
    return { page: 'service', id: MOVED[sub] };
  }
  switch (head) {
    case '':
      return { page: 'home' };
    case 'services':
      return sub ? { page: 'service', id: sub } : { page: 'services' };
    case 'about':
      return { page: 'about' };
    case 'faq':
      return { page: 'faq' };
    case 'contact':
    case 'form': // old enquiry link
      return { page: 'contact' };
    default:
      return { page: 'notfound' };
  }
}

/** Pages from before the four-service structure. */
const MOVED: Record<string, string> = {
  'investment-planning': 'wealth-creation',
  'financial-planning': 'wealth-creation',
  'life-insurance': 'insurance-solutions',
  'health-insurance': 'insurance-solutions',
  'itr-services': 'taxation',
};

/** Stable key for a page: path only (query and hash don't change the page). */
export const pageKey = () => window.location.pathname;

/** '/services/mutual-funds' -> '/margo-advisory/services/mutual-funds' */
export const href = (to: string) => BASE + to.replace(/^\/+/, '');

/** Client-side navigation. Same page + #hash scrolls there; same page alone scrolls to the top. */
export function navigate(to: string) {
  const [pathAndQuery, hash] = to.split('#');
  const nextPath = href(pathAndQuery || '/').split('?')[0];
  const samePage = nextPath === window.location.pathname;

  if (samePage) {
    window.history.replaceState({}, '', href(to));
    scrollToTarget(hash || 'top');
    return;
  }
  window.history.pushState({ scrollTo: hash || null }, '', href(to));
  window.dispatchEvent(new PopStateEvent('popstate', { state: { scrollTo: hash || null } }));
}
