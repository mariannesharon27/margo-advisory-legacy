import React from 'react';
import { Star } from 'lucide-react';
import { MARGO_CONTACT, SAMPLE_REVIEWS, showSample } from '../data/margoData';
import { Accent, Arrow, Container, asset, textLink, SectionHeader } from './ui';

type R = (typeof SAMPLE_REVIEWS)[number];

const Card: React.FC<{ r: R }> = ({ r }) => (
  <figure className="w-[290px] sm:w-auto shrink-0 rounded-2xl bg-card ring-1 ring-ink/6 p-5 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.4)]">
    <div className="flex gap-0.5 text-[#F5A524]" aria-label="5 out of 5">
      {Array.from({ length: 5 }).map((_, k) => (
        <Star key={k} className="w-3.5 h-3.5 fill-current" aria-hidden />
      ))}
    </div>
    <blockquote className="mt-3 text-[14px] leading-relaxed text-ink">{r.text}</blockquote>
    <figcaption className="mt-4 flex items-center gap-2.5">
      {r.avatar ? (
        <img src={asset(r.avatar)} alt="" loading="lazy" className="w-8 h-8 rounded-full object-cover" />
      ) : (
        <span className="w-8 h-8 rounded-full bg-brand text-on-brand text-[12px] font-semibold flex items-center justify-center">
          {r.name.split(' ').map((p) => p[0]).join('')}
        </span>
      )}
      <span>
        <span className="block text-[13px] font-semibold text-ink">{r.name}</span>
        <span className="block text-[11px] text-ink/55">
          {r.city} · {r.service}
        </span>
      </span>
    </figcaption>
  </figure>
);

/** Column that scrolls endlessly (content doubled for a seamless loop). */
const Column: React.FC<{ items: R[]; dur: number; reverse?: boolean }> = ({ items, dur, reverse }) => (
  <div className="overflow-hidden">
    <div className="marquee-y flex flex-col gap-4" style={{ ['--dur' as string]: `${dur}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
      {[...items, ...items].map((r, i) => (
        <Card key={r.name + i} r={r} />
      ))}
    </div>
  </div>
);

const Row: React.FC<{ items: R[]; dur: number; reverse?: boolean }> = ({ items, dur, reverse }) => (
  <div className="overflow-hidden">
    <div className="marquee-x flex gap-3 w-max" style={{ ['--dur' as string]: `${dur}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
      {[...items, ...items].map((r, i) => (
        <Card key={r.name + i} r={r} />
      ))}
    </div>
  </div>
);

/**
 * Client reviews: three endlessly scrolling columns on desktop, two rows on phones.
 * SAMPLE reviews show only in development; real ones replace them in margoData.ts.
 */
export const Reviews: React.FC = () => {
  const all = SAMPLE_REVIEWS.filter(showSample);
  if (all.length === 0) return null;
  const third = Math.ceil(all.length / 3);
  const cols = [all.slice(0, third), all.slice(third, third * 2), all.slice(third * 2)];
  const half = Math.ceil(all.length / 2);

  return (
    <section className="bg-paper py-16 lg:py-24 overflow-hidden" aria-labelledby="reviews-title">
      <Container>
        <SectionHeader center id="reviews-title" eyebrow="Client stories" title={<>Trusted by families <Accent>across Mumbai.</Accent></>} />
        {MARGO_CONTACT.googleReviewsUrl && (
          <div className="mt-4 flex justify-center">
            <a href={MARGO_CONTACT.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
              Read reviews on Google <Arrow up />
            </a>
          </div>
        )}
      </Container>

      {/* Desktop: three columns */}
      <Container className="hidden md:block mt-12">
        <div className="marquee-pause relative grid grid-cols-3 gap-4 h-[560px] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]">
          <Column items={cols[0]} dur={38} />
          <Column items={cols[1]} dur={46} reverse />
          <Column items={cols[2]} dur={42} />
        </div>
      </Container>

      {/* Phones: two rows */}
      <div className="md:hidden mt-10 space-y-3 marquee-pause [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <Row items={all.slice(0, half)} dur={50} />
        <Row items={all.slice(half)} dur={56} reverse />
      </div>
    </section>
  );
};
