import { MARGO_CONTACT } from '../data/margoData';

/**
 * Formspree form that emails every enquiry to Margo Finserv.
 * VITE_FORMSPREE_ENDPOINT (in .env or a GitHub Actions variable) overrides it.
 */
const DEFAULT_ENDPOINT = 'https://formspree.io/f/maejwnjb';
export const FORMSPREE_ENDPOINT = ((import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '').trim() || DEFAULT_ENDPOINT).trim();

export interface Lead {
  name: string;
  phone: string;
  email?: string;
  topic: string;
  bestTime?: string;
  message?: string;
  source?: string;
}

/** "Mutual Funds" → "Mutual Funds"; "General Enquiry" → "your services". */
const about = (topic: string) => (!topic || topic === 'General Enquiry' ? 'your services' : topic);

/** The enquiry as a short letter, as Margo Finserv reads it in the email. */
export function leadLetter(l: Lead) {
  const lines = ['Hello Margo Finserv,', '', `I would like to talk about ${about(l.topic)}.`];
  if (l.message) lines.push('', l.message);
  lines.push('', `Please contact me on ${l.phone}${l.bestTime ? `, preferably in the ${l.bestTime.split(' ')[0].toLowerCase()}` : ''}.`);
  lines.push('', 'Regards,', l.name);
  return lines.join('\n');
}

export const leadSubject = (l: Lead) => `New enquiry: ${l.topic} | ${l.name} | Margo Finserv`;

/** The letter followed by the details, for the email-app fallback. */
export function leadMessage(l: Lead) {
  const details = [`Name: ${l.name}`, `Mobile: ${l.phone}`];
  if (l.email) details.push(`Email: ${l.email}`);
  details.push(`Service: ${l.topic}`);
  if (l.bestTime) details.push(`Best time to call: ${l.bestTime}`);
  return leadLetter(l) + '\n\n---\n' + details.join('\n');
}

/** "Home page", "Mutual Fund Distribution page"… plus which button opened the form. */
function sentFrom(source?: string) {
  const title = typeof document !== 'undefined' ? document.title : '';
  const page = !title || title.startsWith('Margo Finserv') ? 'Home' : title.split(' | ')[0];
  const where = source && !source.includes('page') ? `, ${source.replace(/^Navbar$/, 'top menu').replace(/^Hero$/, 'top of the page')}` : '';
  return `${page} page${where}`;
}

/**
 * Sends the enquiry to Margo Finserv's inbox via Formspree. Resolves true on success.
 * Each key is the label Formspree shows; `email` also becomes the reply-to address.
 */
export async function sendLeadEmail(l: Lead): Promise<boolean> {
  if (!FORMSPREE_ENDPOINT) return false;
  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: leadSubject(l),
        Enquiry: leadLetter(l),
        Name: l.name,
        Mobile: l.phone,
        ...(l.email ? { email: l.email } : {}),
        Service: l.topic,
        'Best time to call': l.bestTime || 'Any time',
        'Sent from': sentFrom(l.source),
        Consent: 'Agreed to be contacted about this enquiry',
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Fallback if Formspree cannot be reached: the visitor's own email app, enquiry pre-filled. */
export const leadMailto = (l: Lead) =>
  `mailto:${MARGO_CONTACT.email}?subject=${encodeURIComponent(leadSubject(l))}&body=${encodeURIComponent(leadMessage(l))}`;

/** Indian mobile: 10 digits starting 6-9, optional +91 / 0 prefix. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  const ten =
    digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits.length === 11 && digits.startsWith('0') ? digits.slice(1) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? `+91 ${ten.slice(0, 5)} ${ten.slice(5)}` : null;
}

export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
