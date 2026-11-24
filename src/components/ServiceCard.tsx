import React from 'react';
import { motion } from 'motion/react';
import type { ServiceItem } from '../types';
import { Arrow, EASE, ICONS, Link } from './ui';

/** Expertise card: icon, name, one line and "Explore More". The whole card is the link. */
export const ServiceCard: React.FC<{ s: ServiceItem; index?: number }> = ({ s, index = 0 }) => {
  const Icon = ICONS[s.iconName];
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
      className="h-full"
    >
      <Link
        to={'/services/' + s.id}
        className="group flex h-full flex-col rounded-2xl bg-card ring-1 ring-ink/8 p-4 sm:p-6 lg:p-7 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:ring-accent/50 hover:shadow-[0_24px_48px_-30px_rgba(0,0,0,0.45)]"
      >
        <span className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl bg-alt text-accent flex items-center justify-center transition-colors duration-300 group-hover:bg-brand group-hover:text-on-brand">
          <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.6]" aria-hidden />
        </span>
        <span className="mt-2.5 sm:mt-4 flex items-end min-h-[2.2em] xl:min-h-0 font-serif font-semibold text-[20px] sm:text-[25px] leading-[1.1] text-ink">{s.title}</span>
        <span className="mt-2 block text-left [text-wrap:pretty] text-[13.5px] sm:text-[15px] leading-[1.5] sm:leading-relaxed text-ink/70">{s.short}</span>
        <span className="mt-auto pt-4 sm:pt-5 inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-semibold text-ink">
          Explore More <Arrow />
        </span>
      </Link>
    </motion.article>
  );
};
