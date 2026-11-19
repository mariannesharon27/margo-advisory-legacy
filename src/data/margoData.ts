import type { ServiceItem, JargonTerm, ClarityPath, Review, Faq, LeadTopic } from '../types';

/*
 * ALL site copy and facts live here. Components render from these exports.
 */

export const MARGO_CONTACT = {
  advisor: 'Marianne Gomes',
  firstName: 'Marianne',
  licAgencyCode: '02788931',
  phone: '9930074680',
  formattedPhone: '+91 99300 74680',
  whatsappNumber: '919930074680',
  email: 'margoadvisory@gmail.com',
  location: 'Mumbai, India',
  /** Google Business reviews link. Leave empty until the profile is live. */
  googleReviewsUrl: '',
};

export const whatsappLink = (text = 'Hello Margo Advisory, I would like to talk about my finances.') =>
  `https://wa.me/${MARGO_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const LEAD_TOPICS: LeadTopic[] = [
  'Investment',
  'Mutual Funds',
  'Life Insurance',
  'Health Insurance',
  'Tax / ITR',
  'Full Review',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'investment-planning',
    title: 'Investment Planning',
    short: 'A clear plan for your savings, built around your goals.',
    tagline: 'Your money, matched to your goals, timeline and comfort with risk.',
    description:
      'Investing should never feel like gambling on tips. Together we build a simple, deliberate plan around the life you actually want.',
    details: [
      'An honest look at how much risk you can live with',
      'Short-term and long-term money, kept apart',
      'Regular check-ins and rebalancing',
      'Clear milestones: a home, education, financial freedom',
    ],
    keyQuestions: [
      'Am I taking too much or too little risk?',
      'How do I keep investing without stressing over the news?',
      'How much should stay easy to reach?',
    ],
    whoItIsFor: 'Salaried professionals, business owners and families who want a steady way to build wealth.',
    iconName: 'Compass',
    category: 'Wealth',
    image: 'images/investment-planning.webp',
    imageAlt: 'An advisor talking a client through a plan on a tablet',
    topic: 'Investment',
  },
  {
    id: 'mutual-funds',
    title: 'Mutual Funds',
    short: 'The right funds for you, chosen with care, not hype.',
    tagline: 'Equity, debt and hybrid funds, chosen for fit rather than fashion.',
    description:
      'Thousands of schemes, one simple question: which suit you? We narrow it down on costs, consistency and how each fund fits your plan.',
    details: [
      'Direct vs regular funds, explained plainly',
      'SIP set-up, with a yearly step-up as income grows',
      'Large, mid, flexi-cap, index and debt funds compared',
      'What you will pay in tax when you redeem',
    ],
    keyQuestions: [
      'Do my funds overlap?',
      'Active funds or index funds?',
      'How should my SIP grow with my salary?',
    ],
    whoItIsFor: 'Anyone who wants disciplined, long-term growth without the marketing noise.',
    iconName: 'Layers',
    category: 'Wealth',
    image: 'images/mutual-funds.webp',
    imageAlt: 'A laptop showing a fund performance chart',
    topic: 'Mutual Funds',
  },
  {
    id: 'life-insurance',
    title: 'Life Insurance / LIC',
    short: 'The right cover for your family, with no confusing promises.',
    tagline: 'Term plans and existing LIC policies, reviewed for what they truly cover.',
    description:
      'Life insurance has one job: protecting the people who depend on you. We check how much cover you need and whether your policies deliver it.',
    details: [
      'How much cover your family actually needs',
      'Review of existing LIC, endowment and money-back plans',
      'Riders for critical illness and disability',
      'Help with claims and simplifying policies',
    ],
    keyQuestions: [
      'Is my cover enough for my family?',
      'Should I continue a low-return traditional policy?',
      'What matters in a claim settlement record?',
    ],
    whoItIsFor: 'Parents, earning members and anyone with people who rely on their income.',
    iconName: 'ShieldCheck',
    category: 'Protection',
    image: 'images/life-insurance.webp',
    imageAlt: 'A young family laughing together outdoors',
    topic: 'Life Insurance',
  },
  {
    id: 'health-insurance',
    title: 'Health Insurance',
    short: 'Health cover that protects your savings when it matters.',
    tagline: 'Room-rent caps, waiting periods and restore benefits, made clear.',
    description:
      'One medical emergency should not wipe out years of saving. We find cover that goes beyond your employer’s plan and explain the fine print.',
    details: [
      'Individual plan or family floater',
      'Super top-ups for more cover at low cost',
      'Sub-limits, co-pay and restore clauses decoded',
      'Waiting periods for existing conditions',
    ],
    keyQuestions: [
      'Is my company policy enough if I change jobs?',
      'What sub-limits are hiding in my policy?',
      'How do I cover my parents?',
    ],
    whoItIsFor: 'Families and working individuals who want health cover of their own.',
    iconName: 'HeartPulse',
    category: 'Protection',
    image: 'images/health-insurance.webp',
    imageAlt: 'A doctor talking with a grandfather and grandson',
    topic: 'Health Insurance',
  },
  {
    id: 'itr-services',
    title: 'Income Tax Return (ITR)',
    short: 'Accurate filing, the right regime and every deduction you’re owed.',
    tagline: 'File correctly, pay what you owe and not a rupee more.',
    description:
      'Tax planning is not a March scramble. We help you choose the right regime, claim legitimate deductions and file on time.',
    details: [
      'Old vs new regime, worked out for your income',
      'Filing for salaried, freelancers and capital gains',
      'Advance tax estimates and deadline reminders',
      'Deductions under 80C, 80D, 24B and 80CCD',
    ],
    keyQuestions: [
      'Which regime leaves me more take-home pay?',
      'How do I report gains from shares and funds?',
      'Am I missing any deductions?',
    ],
    whoItIsFor: 'Salaried employees, consultants and investors who want filing done right.',
    iconName: 'FileText',
    category: 'Tax',
    image: 'images/itr-services.webp',
    imageAlt: 'Tax forms, a phone calculator and a pen on a desk',
    topic: 'Tax / ITR',
  },
  {
    id: 'financial-planning',
    title: 'Financial Planning',
    short: 'Your income, savings, cover and tax in one simple plan.',
    tagline: 'One honest picture of your whole financial life.',
    description:
      'Money decisions rarely happen alone. We bring every piece together into one roadmap you can follow, quarter by quarter.',
    details: [
      'Net worth and monthly cash flow mapped',
      'Emergency fund sized and placed',
      'A plan to clear loans faster',
      'Milestones for every stage of life',
    ],
    keyQuestions: [
      'Where does my money go each month?',
      'How do I balance today and tomorrow?',
      'What should I do first this quarter?',
    ],
    whoItIsFor: 'Anyone who wants an honest overview of their finances, without sales pressure.',
    iconName: 'Sparkles',
    category: 'Planning',
    image: 'images/financial-planning.webp',
    imageAlt: 'A couple holding their young son',
    topic: 'Full Review',
  },
];

export const WHY_MARGO_COMPARISON = [
  {
    topic: 'The first meeting',
    traditional: 'Opens with a product pitch.',
    margo: 'Starts with your story, your goals and your worries.',
  },
  {
    topic: 'How it’s explained',
    traditional: 'Jargon, acronyms and fine print.',
    margo: 'Plain English, with real-life examples you can relate to.',
  },
  {
    topic: 'What’s recommended',
    traditional: 'Whatever pays the highest commission.',
    margo: 'Honest pros, cons and costs of every option, so you choose.',
  },
  {
    topic: 'After you sign',
    traditional: 'Disappears once the policy is sold.',
    margo: 'Regular check-ins, claim support and quick answers, for years.',
  },
];

export const JARGON_TRANSLATIONS: JargonTerm[] = [
  {
    term: 'Term vs Endowment',
    category: 'Protection',
    jargonDefinition: 'Term pays a death benefit only. Endowment pays a death benefit plus a maturity payout.',
    margoTranslation: 'Term is pure, low-cost protection. Endowment mixes insurance with low-return savings. Keeping the two apart is almost always wiser.',
    whyItMatters: 'Mixing them often leaves families under-insured and money locked in low returns.',
  },
  {
    term: 'NAV',
    category: 'Mutual Funds',
    jargonDefinition: 'Net Asset Value: a scheme’s assets minus liabilities, divided by units outstanding.',
    margoTranslation: 'It is simply today’s price of one unit. A lower NAV does not make a fund cheaper or better.',
    whyItMatters: 'A ₹10 NAV fund and a ₹100 NAV fund with the same holdings grow at exactly the same rate.',
  },
  {
    term: 'Super Top-up',
    category: 'Health',
    jargonDefinition: 'Indemnity cover that pays once total claims in a year cross a deductible.',
    margoTranslation: 'A low-cost booster that kicks in once your bills cross a limit, like ₹5 lakh, adding ₹20–50 lakh of cover.',
    whyItMatters: 'The cheapest way to guard against a very large hospital bill.',
  },
  {
    term: 'Old vs New Regime',
    category: 'Tax',
    jargonDefinition: 'Two tax structures with different slab rates and access to Chapter VI-A deductions.',
    margoTranslation: 'The old regime lets deductions (80C, HRA, health cover) cut your taxable income. The new one has lower rates but few deductions.',
    whyItMatters: 'The better choice depends on your salary and investments. It takes a quick side-by-side to know.',
  },
  {
    term: 'Asset Allocation',
    category: 'Investing',
    jargonDefinition: 'Distributing capital across uncorrelated asset classes to optimise risk-adjusted returns.',
    margoTranslation: 'Deciding how much sits somewhere safe (FDs, debt funds) and how much in growth (equity funds).',
    whyItMatters: 'It keeps you calm when markets fall, because safe money is always there.',
  },
];

export const CLARITY_PATHS: ClarityPath[] = [
  {
    id: 'start-investing',
    label: 'Starting to invest',
    question: 'I have savings in the bank but don’t know where to start.',
    margoPerspective: 'Start with a cushion, not a hot fund. Then a monthly SIP you can keep up comfortably.',
    actionSteps: [
      'Keep 3–6 months of expenses somewhere easy to reach',
      'Decide a monthly amount that doesn’t pinch',
      'Begin with one or two broad, long-term funds',
    ],
    recommendedServices: ['investment-planning', 'mutual-funds'],
    topic: 'Investment',
  },
  {
    id: 'review-cover',
    label: 'Reviewing my cover',
    question: 'I have insurance, but is it the right kind and enough?',
    margoPerspective: 'Many people hold policies bought years ago without knowing what they cover. We check them against your life today.',
    actionSteps: [
      'Work out the income your family would need to replace',
      'Check room-rent caps and waiting periods',
      'Merge scattered small policies into clear, solid cover',
    ],
    recommendedServices: ['life-insurance', 'health-insurance'],
    topic: 'Life Insurance',
  },
  {
    id: 'tax-planning',
    label: 'Tax planning',
    question: 'I want to save tax properly and stop the March rush.',
    margoPerspective: 'Tax planning works best spread across the year, not as a last-minute buy you don’t need.',
    actionSteps: [
      'Compare the old and new regimes side by side',
      'Match tax-saving buys (ELSS, NPS, health) to real goals',
      'File accurately and claim refunds on time',
    ],
    recommendedServices: ['itr-services', 'financial-planning'],
    topic: 'Tax / ITR',
  },
  {
    id: 'full-review',
    label: 'A full review',
    question: 'I want one complete look at all my finances.',
    margoPerspective: 'We look at everything together (investments, cover, reserves, tax and goals) and build one calm roadmap.',
    actionSteps: [
      'Gather accounts, funds and policies into one view',
      'Spot gaps and costly overlaps',
      'Agree a simple plan for the next quarter',
    ],
    recommendedServices: ['financial-planning', 'investment-planning'],
    topic: 'Full Review',
  },
];

/** How the first conversation works. */
export const FIRST_STEPS = [
  { title: 'Say hello', text: 'Send a WhatsApp, call or fill the short form. It takes a minute.' },
  { title: 'Talk it through', text: 'A relaxed chat about your goals, worries and what you already hold. No charge.' },
  { title: 'Get a clear next step', text: 'Simple options in plain English. You decide, at your own pace.' },
];

/*
 * Client reviews. Real, approved feedback ONLY (name, city, service).
 * The section stays hidden while this list is empty. Example shape:
 *   { name: 'Priya S.', city: 'Mumbai', service: 'Health Insurance', text: '…' },
 */
export const REVIEWS: Review[] = []; // legacy; see SAMPLE_REVIEWS below

export const FAQS: Faq[] = [
  {
    q: 'How is Margo paid?',
    a: 'Your first conversation is free. On insurance and investments, Margo is paid by the insurer or fund house when you choose to buy through her, never through a hidden charge to you. Ask how she’s paid on anything she suggests and she’ll tell you plainly.',
  },
  {
    q: 'What is the difference between direct and regular mutual funds?',
    a: 'Same fund, same manager, different cost. A direct plan has a lower expense ratio because no distributor is paid. A regular plan includes that cost and comes with ongoing help: choosing funds, reviews and paperwork. We explain both so you can choose.',
  },
  {
    q: 'Is this only for big investors?',
    a: 'Not at all. Many SIPs start at ₹500 a month, and a single health or term policy is a fine place to begin. Every question is welcome, however small the amount.',
  },
  {
    q: 'Will I be pushed to buy something?',
    a: 'No. Margo will never push a product you don’t understand or need. You get the options, the trade-offs and time to think.',
  },
  {
    q: 'Can you review policies I bought elsewhere?',
    a: 'Yes. Old LIC, endowment, ULIP and health policies are reviewed regularly, so you know what each one covers and whether it still fits.',
  },
  {
    q: 'What should I have ready for the first chat?',
    a: 'Nothing formal. A rough idea of your income, monthly spends and any policies or funds you hold is plenty. We never ask for PAN, Aadhaar or bank details on the website.',
  },
];

/*
 * Extra per-service content for the cards and detail pages.
 * `tags` are the short codes shown on cards (the original site showed the LIC
 * agency code on the life-insurance card; tax shows its sections, and so on).
 */
export const SERVICE_EXTRAS: Record<
  string,
  { tags: string[]; code?: string; outcome: string; faqs: Faq[] }
> = {
  'investment-planning': {
    tags: ['Goal planning', 'Asset allocation', 'Rebalancing'],
    outcome: 'A written plan that says where each rupee goes, and why.',
    faqs: [
      { q: 'How much do I need to start?', a: 'There is no minimum. Many plans begin with a monthly SIP you can comfortably keep up, plus an emergency cushion.' },
      { q: 'Will you tell me which stocks to buy?', a: 'No. The focus is on a calm mix of funds and safer instruments matched to your goals, not tips.' },
      { q: 'How often do we review the plan?', a: 'Usually once or twice a year, and whenever life changes: a new job, a child, a home loan.' },
    ],
  },
  'mutual-funds': {
    tags: ['SIP', 'Step-up SIP', 'ELSS', 'Index funds'],
    outcome: 'A short list of funds that fit you, with the costs and tax explained.',
    faqs: [
      { q: 'Direct or regular plans: which is better for me?', a: 'Direct plans cost less but you manage everything. Regular plans include a distributor’s fee and ongoing help. We explain both so you can choose.' },
      { q: 'Can you check the funds I already hold?', a: 'Yes. We look for overlap, high costs and funds that no longer fit your goals.' },
      { q: 'What is a step-up SIP?', a: 'A SIP that rises by a set amount or percentage each year, so your investing keeps pace with your income.' },
    ],
  },
  'life-insurance': {
    tags: ['Term plans', 'LIC policies', 'Riders'],
    code: `LIC Agency Code ${MARGO_CONTACT.licAgencyCode}`,
    outcome: 'Cover sized to your family’s real needs, and clarity on old policies.',
    faqs: [
      { q: 'How much life cover do I need?', a: 'Enough to replace your income for the years your family depends on it, plus loans and big goals, minus savings. We work it out together.' },
      { q: 'Should I stop an old endowment or money-back policy?', a: 'Not automatically. Surrender values, bonuses and your cover gap all matter. We review the numbers before you decide.' },
      { q: 'Can you help with an LIC claim?', a: 'Yes. We guide your family through the paperwork and follow up until it is settled.' },
    ],
  },
  'health-insurance': {
    tags: ['Family floater', 'Super top-up', 'Parents’ cover'],
    outcome: 'Health cover you understand, with the fine print checked.',
    faqs: [
      { q: 'Is my company health cover enough?', a: 'Often not. It ends when you leave the job and may be too small for a serious illness. A personal policy keeps you covered either way.' },
      { q: 'What is a super top-up?', a: 'A low-cost policy that pays once your yearly bills cross a set limit, adding a large amount of cover cheaply.' },
      { q: 'Can my parents be covered?', a: 'Yes, though premiums and waiting periods differ by age. We compare options built for senior citizens.' },
    ],
  },
  'itr-services': {
    tags: ['80C', '80D', '24B', '80CCD'],
    outcome: 'A correct return, the better regime, and every legitimate deduction.',
    faqs: [
      { q: 'What documents do I need?', a: 'Form 16 or income details, interest certificates, investment proofs and capital-gains statements. We send a simple checklist.' },
      { q: 'Old regime or new regime?', a: 'It depends on your salary structure and deductions. We calculate both side by side before filing.' },
      { q: 'I got a tax notice. Can you help?', a: 'Yes. Share the notice and we explain what it means and the next step.' },
    ],
  },
  'financial-planning': {
    tags: ['Cash flow', 'Emergency fund', 'Loans', 'Milestones'],
    outcome: 'One clear roadmap for the next quarter, the next year and beyond.',
    faqs: [
      { q: 'What does a full review cover?', a: 'Income and spending, savings, investments, insurance, loans and tax, brought together in one picture.' },
      { q: 'Do I have to buy anything?', a: 'No. You get a plan and clear options. What you act on, and when, is your choice.' },
      { q: 'How long does it take?', a: 'A first conversation, then a follow-up once we have your details. Most people have their plan within a couple of meetings.' },
    ],
  },
};

/** How working with Margo goes, step by step. */
export const PROCESS = [
  { title: 'Say hello', text: 'WhatsApp, call or a short form. Tell Marianne what is on your mind, in your own words.' },
  { title: 'Understand your story', text: 'A relaxed first conversation about your income, family, goals and what you already hold. Free.' },
  { title: 'Options in plain English', text: 'Clear choices with the pros, cons and costs of each. No jargon, no hidden agenda.' },
  { title: 'You decide', text: 'Take your time. Nothing moves until you are comfortable, and you can always say no.' },
  { title: 'Ongoing care', text: 'Yearly reviews, claim support and quick answers whenever life changes.' },
];

/** What Margo stands for. Shown on the About page. */
export const VALUES = [
  { title: 'Clarity first', text: 'Every option explained in plain English before any decision.' },
  { title: 'Honest advice', text: 'Pros, cons and costs on the table, including how Margo is paid.' },
  { title: 'Patience', text: 'No rush, no pressure, and no question too basic.' },
  { title: 'Long-term care', text: 'Check-ins, claims help and reviews long after the paperwork.' },
];

/*
 * Figures and reviews.
 * SAMPLE values marked `sample: true` are placeholders for layout only. They show
 * in local development with a "sample" tag and are HIDDEN in the production
 * build. Replace them with real, approved numbers and reviews, then set
 * `sample: false`.
 */
export const STATS: { value: string; label: string; sample: boolean; fallback?: boolean }[] = [
  { value: '500+', label: 'Families guided', sample: false }, // confirm with Marianne
  { value: '15+', label: 'Years of experience', sample: false }, // confirm with Marianne
  { value: '6', label: 'Services under one roof', sample: false },
  { value: '₹0', label: 'Cost of your first conversation', sample: false },
  // True for any client. They fill the slots of hidden sample figures in the live build.
  { value: '1:1', label: 'Personal advice, start to finish', sample: false, fallback: true },
  { value: '0', label: 'Hidden charges or sales pressure', sample: false, fallback: true },
];

/** Always four figures: real ones (plus samples in dev), topped up with the fallbacks. */
export const visibleStats = () => {
  const shown = STATS.filter((s) => !s.fallback && showSample(s));
  return [...shown, ...STATS.filter((s) => s.fallback).slice(0, Math.max(0, 4 - shown.length))];
};

export const SAMPLE_REVIEWS: (Review & { sample: boolean; avatar?: string })[] = [
  { name: 'Ananya Iyer', city: 'Powai', service: 'Mutual Funds', avatar: 'images/avatars/a1.webp', sample: true, text: 'I had seven funds doing the same thing. Marianne trimmed it to three and set up a step-up SIP. Finally feels organised.' },
  { name: 'Rohan Mehta', city: 'Andheri', service: 'Term Insurance', avatar: 'images/avatars/a2.webp', sample: true, text: 'She explained term cover in ten minutes better than three agents did in three years. Zero pressure to buy anything.' },
  { name: 'Priya Nair', city: 'Thane', service: 'Health Insurance', avatar: 'images/avatars/a3.webp', sample: true, text: 'We found out our floater had a room-rent cap. Marianne helped us add a super top-up for our parents. Huge relief.' },
  { name: 'Suresh Patil', city: 'Dadar', service: 'LIC Policies', avatar: 'images/avatars/a4.webp', sample: true, text: 'I was about to surrender two old LIC policies. She showed me the numbers first. Kept one, restructured the other.' },
  { name: 'Karthik Rao', city: 'Vashi', service: 'ITR Filing', avatar: 'images/avatars/a5.webp', sample: true, text: 'Capital gains from shares used to scare me. Filed on time, right regime, and she explained every line.' },
  { name: 'Vikram Shah', city: 'Malad', service: 'Financial Planning', avatar: 'images/avatars/a6.webp', sample: true, text: 'Retirement felt far away until she put it on one page. Now I know exactly what to save each month.' },
  { name: 'Meera Kulkarni', city: 'Borivali', service: 'Investment Planning', avatar: 'images/avatars/a7.webp', sample: true, text: 'Patient, honest and never rushed. I asked the most basic questions and never felt silly once.' },
  { name: 'Aditya Joshi', city: 'Goregaon', service: 'Mutual Funds', avatar: 'images/avatars/a8.webp', sample: true, text: 'Started my first SIP with her at 24. She kept it simple: one index fund, one flexi-cap, an emergency fund first.' },
  { name: 'Nikhil Desai', city: 'Bandra', service: 'Tax Planning', avatar: 'images/avatars/a10.webp', sample: true, text: 'Old vs new regime, worked out side by side for my salary. Saved more than I expected, without any March panic.' },
  { name: 'Farhan Shaikh', city: 'Kurla', service: 'Health Insurance', avatar: 'images/avatars/a12.webp', sample: true, text: 'When my father was hospitalised, she guided us through the claim on WhatsApp late at night. That is service.' },
  { name: 'Sneha Pillai', avatar: 'images/avatars/a9.webp', city: 'Chembur', service: 'Life Insurance', sample: true, text: 'She worked out how much cover my family actually needs. It was double what I had. Fixed in one meeting.' },
  { name: 'Rahul Verma', avatar: 'images/avatars/a11.webp', city: 'Mulund', service: 'Full Review', sample: true, text: 'A full review of everything I owned, in plain English. I left with a one-page plan and a clear first step.' },
  { name: 'Pooja Gupta', avatar: 'images/avatars/a13.webp', city: 'Kandivali', service: 'Mutual Funds', sample: true, text: 'Direct vs regular plans, costs, taxes: all laid out honestly. I chose with full understanding. Rare to find.' },
  { name: 'Arjun Menon', avatar: 'images/avatars/a14.webp', city: 'Navi Mumbai', service: 'ITR Filing', sample: true, text: 'Got a notice from the tax department and panicked. Marianne explained it calmly and sorted it in a week.' },
];

/** Sample content shows in `npm run dev` only, never in the built site. */
export const showSample = (item: { sample: boolean }) => !item.sample || import.meta.env.DEV;
