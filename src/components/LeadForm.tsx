import React, { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronDown, Loader2, Lock, Send } from 'lucide-react';
import { LEAD_TOPICS, MARGO_CONTACT, whatsappLink } from '../data/margoData';
import { FORMSPREE_ENDPOINT, leadMailto, normalisePhone, sendLeadEmail, validEmail, type Lead } from '../lib/lead';
import { btn } from './ui';
import { WhatsAppIcon } from './icons';

const BEST_TIMES = ['Morning (9–12)', 'Afternoon (12–4)', 'Evening (4–8)'];

type Errors = Partial<Record<'name' | 'phone' | 'email' | 'topic' | 'consent', string>>;

const ERR = 'text-[#C0412B] dark:text-[#FF8A73]';

const field = (err?: string) =>
  `w-full h-11 sm:h-10 rounded-lg bg-card border px-3.5 text-[15px] text-ink placeholder:text-ink/35 transition-[border-color,box-shadow] focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/12 ${
    err ? 'border-[#C0412B] dark:border-[#FF8A73]' : 'border-ink/12 hover:border-ink/25'
  }`;

const Label: React.FC<{ htmlFor: string; children: React.ReactNode; optional?: boolean; required?: boolean }> = ({ htmlFor, children, optional, required }) => (
  <label htmlFor={htmlFor} className="block mb-1.5 text-[12px] font-semibold text-ink/80">
    {children}
    {required && <span className={ERR}> *</span>}
    {optional && <span className="font-normal text-ink/40"> (optional)</span>}
  </label>
);

const Err: React.FC<{ id: string; msg?: string }> = ({ id, msg }) =>
  msg ? (
    <p id={id} className={`mt-1 text-[12px] font-medium ${ERR}`}>
      {msg}
    </p>
  ) : null;

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { options: string[]; placeholder: string; err?: string }> = ({
  options,
  placeholder,
  err,
  value,
  ...rest
}) => (
  <div className="relative">
    <select value={value} {...rest} className={`${field(err)} appearance-none pr-10 cursor-pointer ${value ? '' : 'text-ink/40'}`}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" aria-hidden />
  </div>
);

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

/**
 * Enquiry form. Sends straight to Margo's email through Formspree.
 * Without an endpoint it opens the visitor's email app, enquiry pre-filled.
 */
export const LeadForm: React.FC<{ initialTopic?: string; source?: string; autoFocus?: boolean }> = ({ initialTopic = '', source = '', autoFocus }) => {
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(LEAD_TOPICS.find((t) => t === initialTopic) ?? '');
  const [bestTime, setBestTime] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [honey, setHoney] = useState('');
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!autoFocus) return;
    const t = window.setTimeout(() => formRef.current?.querySelector<HTMLElement>('[data-field="name"]')?.focus({ preventScroll: true }), 450);
    return () => window.clearTimeout(t);
  }, [autoFocus]);

  const validate = (): Errors => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = 'Please enter your full name.';
    if (phone.length !== 10) e.phone = 'Mobile number must be exactly 10 digits.';
    else if (!normalisePhone(phone)) e.phone = 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.';
    if (email.trim() && !validEmail(email)) e.email = 'Check the email address.';
    if (!topic) e.topic = 'Choose what you need help with.';
    if (!consent) e.consent = 'Please tick this so Margo can contact you.';
    return e;
  };
  const errors = tried ? validate() : {};

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setTried(true);
    const first = Object.keys(validate())[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    if (honey) return;
    const lead: Lead = {
      name: name.trim(),
      phone: normalisePhone(phone)!,
      email: email.trim() || undefined,
      topic,
      bestTime: bestTime || undefined,
      message: message.trim() || undefined,
      source: source || 'Website enquiry form',
    };
    if (!FORMSPREE_ENDPOINT) {
      window.location.href = leadMailto(lead);
      setStatus('mailto');
      return;
    }
    setStatus('sending');
    setStatus((await sendLeadEmail(lead)) ? 'sent' : 'error');
  };

  if (status === 'sent' || status === 'mailto') {
    return (
      <motion.div role="status" aria-live="polite" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-6">
        <span className="w-11 h-11 rounded-full bg-brand text-on-brand flex items-center justify-center">
          <Check className="w-5 h-5" aria-hidden />
        </span>
        <h3 className="mt-5 font-serif font-medium text-[26px] leading-tight text-ink">Thank you, {name.trim().split(' ')[0]}.</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-ink/65 max-w-md">
          {status === 'sent'
            ? 'Your enquiry has reached us. Our team will get in touch with you.'
            : 'Your email app has opened with the enquiry written out. Press Send there and it reaches our team.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn('secondary', 'h-10 text-[13px]')}>
            <WhatsAppIcon className="w-4 h-4" /> Prefer WhatsApp?
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate>
      <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Leave this empty
          <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-6 gap-x-2.5 gap-y-3 sm:gap-x-3 sm:gap-y-3.5">
        <div className="sm:col-span-3">
          <Label htmlFor={id('name')} required>
            Full name
          </Label>
          <input id={id('name')} data-field="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? id('name-e') : undefined} className={field(errors.name)} placeholder="Your name" />
          <Err id={id('name-e')} msg={errors.name} />
        </div>
        <div className="sm:col-span-3">
          <Label htmlFor={id('phone')} required>
            Mobile number
          </Label>
          {/* Exactly 10 digits: anything else is stripped as you type, and a +91 / 0 prefix pasted in is dropped. */}
          <div className="relative">
            <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[15px] text-ink/55 tabular">+91</span>
            <input
              id={id('phone')}
              data-field="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              pattern="[6-9][0-9]{9}"
              value={phone}
              onChange={(e) => {
                const raw = e.target.value;
                let d = raw.replace(/\D/g, '');
                if (/^\s*\+\s*91/.test(raw) || (d.length > 10 && d.startsWith('91'))) d = d.slice(2);
                else if (d.length > 10 && d.startsWith('0')) d = d.slice(1);
                setPhone(d.slice(0, 10));
              }}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? id('phone-e') : undefined}
              className={field(errors.phone) + ' pl-12 tabular'}
              placeholder="10-digit mobile number"
            />
          </div>
          <Err id={id('phone-e')} msg={errors.phone} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={id('email')} optional>
            Email
          </Label>
          <input id={id('email')} data-field="email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? id('email-e') : undefined} className={field(errors.email)} placeholder="you@example.com" />
          <Err id={id('email-e')} msg={errors.email} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={id('topic')} required>
            Service you need
          </Label>
          <Select id={id('topic')} data-field="topic" options={LEAD_TOPICS} placeholder="Select" value={topic} onChange={(e) => setTopic(e.target.value)} err={errors.topic} aria-invalid={!!errors.topic} aria-describedby={errors.topic ? id('topic-e') : undefined} />
          <Err id={id('topic-e')} msg={errors.topic} />
        </div>
        <div className="col-span-2 sm:col-span-2">
          <Label htmlFor={id('time')} optional>
            Best time to call
          </Label>
          <Select id={id('time')} options={BEST_TIMES} placeholder="Any time" value={bestTime} onChange={(e) => setBestTime(e.target.value)} />
        </div>
        <div className="col-span-2 sm:col-span-6">
          <Label htmlFor={id('msg')} optional>
            Message
          </Label>
          <textarea id={id('msg')} rows={4} value={message} maxLength={600} onChange={(e) => setMessage(e.target.value)} className={`${field()} !h-auto min-h-[104px] py-2.5 resize-none no-scrollbar`} placeholder="e.g. I would like to start a SIP for my child’s education." />
        </div>
      </div>

      <label className="mt-4 flex items-start gap-2.5 cursor-pointer">
        <input type="checkbox" data-field="consent" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? id('consent-e') : undefined} className="mt-0.5 w-4 h-4 shrink-0 accent-[var(--t-accent)] cursor-pointer" />
        <span className="text-[13px] text-ink/70">
          I agree to be contacted about my enquiry.<span className={ERR}> *</span>
        </span>
      </label>
      <Err id={id('consent-e')} msg={errors.consent} />

      {status === 'error' && (
        <p className={`mt-4 text-[13px] font-medium ${ERR}`}>
          Couldn’t send just now. Please try again, or{' '}
          <a href={`mailto:${MARGO_CONTACT.email}`} className="underline">
            email us directly
          </a>
          .
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className={btn('primary', 'cta-grad mt-4 w-full h-11 disabled:opacity-60')}>
        {status === 'sending' ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> : <Send className="w-4 h-4" aria-hidden />}
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
      <p className="mt-3 hidden sm:flex items-center gap-1.5 text-[11px] text-ink/45">
        <Lock className="w-3 h-3" aria-hidden /> Goes straight to our inbox. We never ask for PAN, Aadhaar or bank details.
      </p>
    </form>
  );
};
