import React from 'react';
import { Accent, Arrow, Link, btn } from '../components/ui';
import { PageHeader } from './ServicesPage';

export const NotFoundPage: React.FC = () => (
  <div className="pb-24">
    <PageHeader center title={<>This page has <Accent>moved.</Accent></>} lead="The link may be old. You can find everything Margo offers from the home page.">
      <div className="flex flex-wrap justify-center gap-2.5">
        <Link to="/" className={btn('primary')}>
          Go to the home page <Arrow />
        </Link>
        <Link to="/services" className={btn('secondary')}>
          Explore Our Services
        </Link>
      </div>
    </PageHeader>
  </div>
);
