import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { CREDENTIALS, MARGO_CONTACT } from '../data/margoData';

/** Slim line above the menu: contact on the left, registration on the right. */
export const TopBar: React.FC = () => (
  <div className="h-8 bg-deep text-on-deep">
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-4 text-[12px] lg:text-[13px] whitespace-nowrap">
      <div className="flex items-center min-w-0">
        <a href={'tel:+91' + MARGO_CONTACT.phone} className="inline-flex items-center gap-1.5 h-8 text-on-deep/85 hover:text-on-deep tabular transition-colors">
          <Phone className="w-3.5 h-3.5 text-glow" aria-hidden /> {MARGO_CONTACT.formattedPhone}
        </a>
        <span aria-hidden className="mx-3 h-3.5 w-px bg-on-deep/25" />
        <a href={'mailto:' + MARGO_CONTACT.email} aria-label={'Email ' + MARGO_CONTACT.email} className="inline-flex items-center gap-1.5 h-8 pr-1 text-on-deep/85 hover:text-on-deep transition-colors">
          <Mail className="w-3.5 h-3.5 text-glow" aria-hidden /> <span className="hidden sm:inline">{MARGO_CONTACT.email}</span>
        </a>
      </div>
      <p className="font-medium text-glow tabular">
        AMFI ARN-{CREDENTIALS.arn}
        <span className="hidden lg:inline">
          <span aria-hidden className="inline-block align-middle mx-3 h-3.5 w-px bg-on-deep/25" />
          {CREDENTIALS.nism}
        </span>
      </p>
    </div>
  </div>
);
