import React, { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { whatsappLink } from '../data/margoData';
import { FAQ_GROUPS } from '../data/faqs';
import { searchFaqs, searchServiceFaqs } from '../lib/faqSearch';
import { scrollToTarget } from '../lib/scroll';
import { Arrow, Container, Link, Reveal, btn, textLink } from '../components/ui';
import { useEnquiry } from '../components/Enquiry';
import { FaqList } from '../components/Faq';
import { WhatsAppIcon } from '../components/icons';
import { PageHeader } from './ServicesPage';

const SUGGESTIONS = ['Children', 'Education', 'SIP', 'ITR', 'Insurance'];

const anchor = (title: string) => 'faq-' + title.toLowerCase().replace(/[^a-z]+/g, '-');

/** First question number of each category (numbers run straight through). */
const STARTS = FAQ_GROUPS.map((_, i) => FAQ_GROUPS.slice(0, i).reduce((t, g) => t + g.items.length, 1));

export const FaqPage: React.FC = () => {
  const { open } = useEnquiry();
  const [query, setQuery] = useState('');
  const active = query.trim().length > 0;
  const hits = useMemo(() => searchFaqs(query), [query]);
  const more = useMemo(() => searchServiceFaqs(query), [query]);
  const total = hits.length + more.reduce((t, m) => t + m.hits.length, 0);
  // Search results are numbered 01, 02, 03… straight through, service-page answers included.
  const moreStarts = more.map((_, i) => hits.length + more.slice(0, i).reduce((t, m) => t + m.hits.length, 0) + 1);

  // The category in view is highlighted in the sticky list.
  const [current, setCurrent] = useState(FAQ_GROUPS[0].title);
  useEffect(() => {
    if (active) return;
    const onScroll = () => {
      // The last category whose heading has passed the line just under the header.
      let on = FAQ_GROUPS[0].title;
      for (const g of FAQ_GROUPS) {
        const el = document.getElementById(anchor(g.title));
        if (el && el.getBoundingClientRect().top <= 140) on = g.title;
      }
      // At the very bottom, the last category wins.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) on = FAQ_GROUPS[FAQ_GROUPS.length - 1].title;
      setCurrent(on);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [active]);

  return (
    <>
      <PageHeader center title="Frequently Asked Questions" lead="Understanding your financial choices begins with asking the right questions.">
        <div className="w-[min(680px,calc(100vw-32px))]">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" aria-hidden />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
              placeholder="Search questions, e.g. SIP or health insurance"
              aria-label="Search frequently asked questions"
              aria-controls="faq-results"
              className="w-full h-14 rounded-xl bg-card ring-1 ring-ink/15 pl-12 pr-24 text-[16px] text-ink placeholder:text-ink/45 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.5)] transition-shadow focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {active && (
              <button type="button" onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-3 rounded-lg inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink/70 hover:bg-alt hover:text-ink cursor-pointer">
                <X className="w-4 h-4" aria-hidden /> Clear
              </button>
            )}
          </form>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-1 text-[13.5px] text-ink/60">
            <span className="mr-1">Try:</span>
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => setQuery(s)} className="min-h-9 px-1.5 font-semibold text-ink underline decoration-accent/60 underline-offset-4 hover:decoration-ink cursor-pointer">
                {s}
              </button>
            ))}
          </p>
        </div>
      </PageHeader>

      <section className="bg-paper pb-12 lg:pb-16">
        <Container>
          <div className="grid gap-10 lg:gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4 xl:col-span-3 min-w-0 order-last lg:order-first">
              <div className="lg:sticky lg:top-[80px] space-y-3">
                <nav aria-label="FAQ categories" className="hidden lg:block rounded-xl bg-card ring-1 ring-ink/10 p-1.5">
                  {FAQ_GROUPS.map((g) => {
                    const on = !active && current === g.title;
                    return (
                      <button
                        key={g.title}
                        type="button"
                        aria-current={on ? 'true' : undefined}
                        onClick={() => {
                          setQuery('');
                          window.setTimeout(() => scrollToTarget(anchor(g.title)), 60);
                        }}
                        className={
                          'flex w-full items-center justify-between gap-3 h-11 px-3.5 rounded-lg text-left text-[14.5px] font-semibold transition-colors cursor-pointer ' +
                          (on ? 'bg-brand text-on-brand' : 'text-ink/75 hover:bg-alt hover:text-ink')
                        }
                      >
                        {g.title}
                        <span className={'text-[12.5px] tabular ' + (on ? 'text-on-brand/70' : 'text-ink/45')}>{g.items.length}</span>
                      </button>
                    );
                  })}
                </nav>
                <div className="rounded-xl bg-alt p-5 lg:p-6">
                  <p className="font-serif font-medium text-[23px] leading-snug text-ink">Didn’t find your answer?</p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink/65">Send us your question. Our team will get in touch with you.</p>
                  <div className="mt-4 grid grid-cols-2 lg:grid-cols-1 gap-2">
                    <button type="button" onClick={() => open({ source: 'FAQ page' })} className={btn('primary', 'px-3')}>
                      Connect With Us <Arrow />
                    </button>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn('secondary', 'px-3')}>
                      <WhatsAppIcon className="w-4 h-4" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            <div id="faq-results" className="lg:col-span-8 xl:col-span-9 min-w-0">
              <p role="status" className="sr-only">
                {active ? `${total} results` : ''}
              </p>
              {!active &&
                FAQ_GROUPS.map((g, i) => (
                  <Reveal key={g.title} id={anchor(g.title)} className={'scroll-mt-24 ' + (i ? 'mt-8 lg:mt-10' : '')}>
                    <h2 className="mb-4 font-serif font-medium text-[27px] lg:text-[36px] leading-tight text-ink">{g.title}</h2>
                    <FaqList items={g.items} start={STARTS[i]} firstOpen={i === 0} />
                  </Reveal>
                ))}
              {active && total > 0 && (
                <>
                  <h2 className="mb-4 font-serif font-medium text-[24px] lg:text-[30px] leading-tight text-ink">
                    {total} {total === 1 ? 'result' : 'results'} for “{query.trim()}”
                  </h2>
                  {hits.length > 0 && <FaqList key={hits[0].q} items={hits.map(({ q, a }) => ({ q, a }))} start={1} />}
                  {more.map((m, i) => (
                    <div key={m.id} className={hits.length || i ? 'mt-8' : ''}>
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4">
                        <p className="font-serif font-medium text-[21px] lg:text-[24px] text-ink">{m.title}</p>
                        <Link to={'/services/' + m.id} className={textLink}>
                          View service <Arrow />
                        </Link>
                      </div>
                      <FaqList key={m.hits[0].q} items={m.hits.map(({ q, a }) => ({ q, a }))} start={moreStarts[i]} firstOpen={hits.length === 0 && i === 0} />
                    </div>
                  ))}
                </>
              )}
              {active && total === 0 && (
                <div className="rounded-xl ring-1 ring-ink/12 px-5 py-10 text-center">
                  <p className="font-serif font-medium text-[25px] leading-snug text-ink">No results for “{query.trim()}”</p>
                  <p className="mt-2 mx-auto max-w-md text-[15px] leading-relaxed text-ink/65">Check the spelling or try another keyword, such as SIP, ITR or insurance.</p>
                  <button type="button" onClick={() => setQuery('')} className={btn('secondary', 'mt-5')}>
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};
