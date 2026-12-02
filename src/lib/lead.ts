import { MARGO_CONTACT } from '../data/margoData';

/**
 * Formspree endpoint, e.g. https://formspree.io/f/abcdwxyz
 * Set VITE_FORMSPREE_ENDPOINT in .env (local) or as a GitHub Actions variable
 * (deploy). Enquiries are emailed to Margo through it. While it is empty, the
 * form falls back to opening the visitor's email app with the enquiry typed in.
 */
export const FORMSPREE_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '').trim();

export interface Lead {
  name: string;
  phone: string;
  email?: string;
  topic: string;
  bestTime?: string;
  message?: string;
  source?: string;
}

export function leadMessage(l: Lead) {
  const lines = ['New website enquiry.', `Name: ${l.name}`, `Phone: ${l.phone}`];
  if (l.email) lines.push(`Email: ${l.email}`);
  lines.push(`Service: ${l.topic}`);
  if (l.bestTime) lines.push(`Best time to call: ${l.bestTime}`);
  if (l.message) lines.push(`Message: ${l.message}`);
  lines.push(`Source: ${l.source || 'Website'}`);
  return lines.join('\n');
}

/** Sends the enquiry to Margo's inbox via Formspree. Resolves true on success. */
export async function sendLeadEmail(l: Lead): Promise<boolean> {
  if (!FORMSPREE_ENDPOINT) return false;
  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `Margo Finserv enquiry: ${l.topic} — ${l.name}`,
        ...(l.email ? { _replyto: l.email, email: l.email } : {}),
        name: l.name,
        phone: l.phone,
        service: l.topic,
        best_time: l.bestTime || '-',
        message: l.message || '-',
        source: l.source || 'Website',
        consent: 'Agreed to be contacted about this enquiry',
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Fallback when Formspree is not set up: the visitor's own email app, enquiry pre-filled. */
export const leadMailto = (l: Lead) =>
  `mailto:${MARGO_CONTACT.email}?subject=${encodeURIComponent(`Website enquiry: ${l.topic} — ${l.name}`)}&body=${encodeURIComponent(leadMessage(l))}`;

/** Indian mobile: 10 digits starting 6-9, optional +91 / 0 prefix. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  const ten =
    digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits.length === 11 && digits.startsWith('0') ? digits.slice(1) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? `+91 ${ten.slice(0, 5)} ${ten.slice(5)}` : null;
}

export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
