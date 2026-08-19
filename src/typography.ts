/**
 * Shared display type scale.
 *
 * Both are fluid on phones (so the line fills its measure) and step up at
 * `sm` / `xl`. Section headings run ~10% below the hero headline.
 *
 * Tailwind v4 scans this file, so the class strings are picked up as written —
 * keep them literal rather than composing them at runtime.
 */
export const HERO_HEADING =
  'text-[clamp(1.35rem,7.2vw,2.4rem)] sm:text-[2.5rem] xl:text-[3.25rem]';

export const SECTION_HEADING =
  'text-[clamp(1.2rem,6.5vw,2.15rem)] sm:text-[2.25rem] xl:text-[2.9rem]';

/** Intro paragraph under a section heading. */
export const SECTION_LEAD =
  'text-sm sm:text-base text-[#121824]/70 leading-relaxed';

/** Small uppercase eyebrow/label used on cards, panels and section kickers. */
export const MICRO_LABEL =
  'text-[10px] font-semibold uppercase tracking-widest';
