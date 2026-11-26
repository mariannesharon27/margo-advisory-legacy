import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { MARGO_CONTACT } from '../data/margoData';

/** Slim line above the menu: phone and email, both clickable. */
export const TopBar: React.FC = () => (
  <div className="h-8 bg-deep text-on-deep">
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-full flex items-center justify-between sm:justify-start gap-3 sm:gap-0 text-[11.5px] min-[380px]:text-[12px] sm:text-[13.5px] lg:text-[14px] font-medium whitespace-nowrap">
      <a href={'tel:+91' + MARGO_CONTACT.phone} className="inline-flex items-center gap-1.5 h-8 text-on-deep/90 hover:text-on-deep tabular transition-colors">
        <Phone className="w-3.5 h-3.5 shrink-0 text-glow" aria-hidden /> {MARGO_CONTACT.formattedPhone}
      </a>
      <span aria-hidden className="hidden sm:block mx-4 h-3.5 w-px bg-on-deep/25" />
      <a href={'mailto:' + MARGO_CONTACT.email} className="inline-flex items-center gap-1.5 h-8 min-w-0 text-on-deep/90 hover:text-on-deep transition-colors">
        <Mail className="w-3.5 h-3.5 shrink-0 text-glow" aria-hidden /> <span className="truncate">{MARGO_CONTACT.email}</span>
      </a>
    </div>
  </div>
);
