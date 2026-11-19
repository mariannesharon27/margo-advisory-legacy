import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';
import { SERVICE_EXTRAS } from '../data/margoData';
import type { ServiceItem } from '../types';
import { EASE, Link, asset } from './ui';

/**
 * Service card: the photograph on top with only an arrow on it, then the
 * title, one line, the LIC code where there is one, and a "Learn more" pill
 * below the photo. The whole card links to the service page. Two per row on phones.
 */
export const ServiceCard: React.FC<{ s: ServiceItem; index?: number; dark?: boolean }> = ({ s, index = 0 }) => {
  const extra = SERVICE_EXTRAS[s.id];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: EASE }}
      className="group h-full"
    >
      <Link
        to={'/services/' + s.id}
        className="flex h-full flex-col rounded-xl bg-card p-1 sm:p-2 ring-1 ring-ink/6 shadow-[0_14px_34px_-28px_rgba(0,0,0,0.45)] transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_26px_50px_-28px_rgba(0,0,0,0.5)]"
      >
        <span className="zoom relative block overflow-hidden rounded-lg bg-alt">
          <img src={asset(s.image)} alt={s.imageAlt} loading="lazy" className="w-full aspect-[4/3.2] object-cover" />
          <span className="absolute right-2 top-2 sm:right-3 sm:top-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/85 backdrop-blur text-black flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="w-4 h-4" aria-hidden />
          </span>
        </span>

        <span className="flex flex-col flex-grow px-1.5 sm:px-3 pt-2.5 sm:pt-4 pb-1.5 sm:pb-3">
          <span className="font-serif font-medium text-[16px] sm:text-[22px] leading-tight text-ink">{s.title}</span>
          <span className="mt-1.5 text-[12px] sm:text-[14px] leading-snug sm:leading-relaxed text-ink/60 line-clamp-2">{s.short}</span>
          {extra?.code && (
            <span className="mt-2 flex items-center gap-1 text-[10px] sm:text-[12px] font-semibold text-accent tabular whitespace-nowrap">
              <BadgeCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden />
              <span className="sm:hidden">{extra.code.replace('Agency ', '')}</span>
              <span className="hidden sm:inline">{extra.code}</span>
            </span>
          )}
          <span className="mt-auto pt-2.5 sm:pt-4">
            <span className="inline-flex items-center gap-1 sm:gap-1.5 h-8 sm:h-9 px-3 sm:px-4 rounded-full bg-ink text-paper text-[11.5px] sm:text-[13px] font-semibold transition-colors duration-300 group-hover:bg-brand group-hover:text-on-brand">
              Learn more <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </span>
        </span>
      </Link>
    </motion.article>
  );
};
