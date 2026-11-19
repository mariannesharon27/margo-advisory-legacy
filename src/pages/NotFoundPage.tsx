import React from 'react';
import { Accent, Arrow, Link, btn } from '../components/ui';
import { PageHeader } from './ServicesPage';

export const NotFoundPage: React.FC = () => (
  <div className="pb-24">
    <PageHeader center eyebrow="Page not found" title={<>This page has <Accent>moved on.</Accent></>} lead="The link may be old. Everything Margo offers is a tap away.">
      <div className="flex flex-wrap justify-center gap-2.5">
        <Link to="/" className={btn('primary')}>
          Go to the home page <Arrow />
        </Link>
        <Link to="/services" className={btn('secondary')}>
          See services
        </Link>
      </div>
    </PageHeader>
  </div>
);
