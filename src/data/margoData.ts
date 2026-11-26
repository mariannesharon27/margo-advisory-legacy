import type { LeadTopic, Review, ServiceItem, TaxYear } from '../types';

/*
 * ALL site copy and facts live here (FAQs are in faqs.ts). Components render
 * from these exports. Wording follows the client's change list, Margo.docx.
 */

export const MARGO_CONTACT = {
  advisor: 'Marianne Sharon Gomes',
  phone: '9930074680',
  formattedPhone: '+91 99300 74680',
  whatsappNumber: '919930074680',
  email: 'margoadvisory@gmail.com',
  location: 'Mumbai, India',
  /** Google Business reviews link. Leave empty until the profile is live. */
  googleReviewsUrl: '',
};

export const CREDENTIALS = {
  arn: '369090',
  nism: 'NISM Series V-A Certified',
  licCode: '02788931',
  iciciCode: 'ILGD00071438',
  itrYears: '7 Years of Experience in Income Tax Return Filing',
};

export const whatsappLink = (text = 'Hello Margo, I would like to connect with you about your services.') =>
  `https://wa.me/${MARGO_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const LEAD_TOPICS: LeadTopic[] = ['Mutual Funds', 'Insurance Solutions', 'Taxation & Compliance', 'Wealth Creation', 'General Enquiry'];

/** Home page headline (also used in the enquiry panel). */
export const HERO = {
  eyebrow: 'Mutual Funds · Insurance · Taxation · Wealth Creation',
  line1: 'Invest. Protect. Grow.',
  line2: 'Build beyond tomorrow.',
};

/** Credentials and trust bar under the hero. */
export const TRUST_BAR = [
  { icon: 'ShieldCheck', title: 'AMFI', text: 'ARN-' + CREDENTIALS.arn },
  { icon: 'Umbrella', title: 'Life Insurance Corporation of India (LIC)', text: 'Life Insurance' },
  { icon: 'ShieldPlus', title: 'ICICI Lombard', text: 'General Insurance' },
  { icon: 'Award', title: 'NISM', text: 'Series V-A Certified' },
];

const AMFI_LABEL = 'AMFI ARN – ' + CREDENTIALS.arn;

export const SERVICES: ServiceItem[] = [
  {
    id: 'mutual-funds',
    title: 'Mutual Fund Distribution',
    navTitle: 'Mutual Fund Distribution',
    short: 'SIPs, lump-sum investments and long-term wealth creation through mutual funds.',
    mobileShort: 'SIPs, lump sum and long-term investing.',
    overview: [
      'From equity and debt to hybrid and index funds, Margo helps you understand investment opportunities aligned with your financial goals, risk appetite and investment horizon.',
      'As an AMFI-registered Mutual Fund Distributor since 2026, we facilitate investments with a focus on financial awareness, transparency and long-term wealth creation.',
    ],
    iconName: 'ChartNoAxesCombined',
    credentials: [AMFI_LABEL, CREDENTIALS.nism],
    offerTitle: 'What We Distribute',
    offers: [
      {
        title: '',
        iconName: 'ChartNoAxesCombined',
        items: [
          'Systematic Investment Plans (SIPs)',
          'Lump-sum investments',
          'Step-Up SIPs',
          'Systematic Withdrawal Plans (SWPs)',
          'Equity, debt, hybrid and index funds',
          'Goal-based investments for children’s education and wealth creation',
          'Investment transaction and portfolio servicing support',
        ],
      },
    ],
    itemIcons: ['CalendarSync', 'Coins', 'ChartNoAxesColumnIncreasing', 'ArrowDownUp', 'ChartPie', 'GraduationCap', 'Headset'],
    disclaimer: 'Mutual Fund investments are subject to market risks, read all scheme related documents carefully.',
    cta: 'Book a Consultation',
    topic: 'Mutual Funds',
  },
  {
    id: 'insurance-solutions',
    title: 'Insurance Solutions',
    navTitle: 'Insurance Solutions',
    short: 'Life, health and general insurance to protect what matters most.',
    mobileShort: 'Life, health and general cover.',
    overview: [
      'Insurance is an essential part of building a secure financial future. At Margo, we help individuals and families understand their insurance options, protect their financial commitments and prepare for life’s uncertainties.',
      'From securing your future to protecting your health and assets, we help you make informed insurance decisions.',
    ],
    iconName: 'ShieldCheck',
    credentials: [],
    offerTitle: 'Our Insurance Offerings',
    offers: [
      {
        title: 'Life Insurance',
        note: 'Life Insurance Corporation of India (LIC)',
        iconName: 'Umbrella',
        credential: 'LIC Agency Code – ' + CREDENTIALS.licCode,
        items: ['Term insurance', 'Endowment plans', 'Money-back policies', 'Children’s future plans', 'Whole life insurance', 'Policy servicing and claim assistance'],
      },
      {
        title: 'General Insurance',
        note: 'ICICI Lombard',
        iconName: 'HeartPulse',
        credential: 'ICICI Lombard Agency Code – ' + CREDENTIALS.iciciCode,
        items: ['Individual health insurance', 'Family floater plans', 'Health cover for parents', 'Super top-up plans', 'Motor insurance', 'Travel insurance'],
      },
    ],
    supportNote:
      'Our support extends beyond the purchase of an insurance policy. We assist with policy documentation, renewal reminders, coverage reviews and claims-related procedures, ensuring continued support throughout your insurance journey.',
    cta: 'Book a Consultation',
    topic: 'Insurance Solutions',
  },
  {
    id: 'taxation',
    title: 'Taxation & Compliance',
    navTitle: 'Taxation & Compliance',
    short: 'Income tax (ITR) and Goods & Services Tax (GST) services, including filing, computation and compliance support.',
    mobileShort: 'ITR and GST filing and compliance.',
    overview: [
      'At Margo, we simplify taxation for individuals, professionals and businesses. From understanding annual Budget amendments and selecting the appropriate tax regime to income tax filing and GST compliance, we help you navigate your tax responsibilities with clarity.',
      'Our support extends beyond filing, including return processing, refunds, outstanding demands and applicable rectifications.',
    ],
    iconName: 'FileText',
    credentials: [CREDENTIALS.itrYears],
    offerTitle: 'Our Tax Services',
    offers: [
      {
        title: 'Income Tax',
        iconName: 'FileText',
        items: [
          'Income tax return filing',
          'Tax computation and regime comparison',
          'Capital gains and advance tax',
          'AIS and Form 26AS reconciliation',
          'Return processing and refunds',
          'Tax notices, demands and rectifications',
          'And other related services',
        ],
        allItems: [
          'Income tax return filing',
          'Old vs. new tax regime comparison',
          'Annual Budget updates and implications',
          'Tax computation and eligible deductions',
          'Capital gains taxation',
          'Advance tax computation',
          'AIS and Form 26AS reconciliation',
          'ITR processing and refunds',
          'Tax demands and rectification assistance',
          'Income tax intimations',
        ],
      },
      {
        title: 'Goods & Services Tax (GST)',
        iconName: 'ReceiptIndianRupee',
        // GST registration, refunds and notice assistance: the client asked to confirm this scope before publishing.
        items: [
          'GST registration and amendments',
          'GST return filing and compliance',
          'GST liability computation',
          'ITC and GSTR-2B reconciliation',
          'Sales and purchase reconciliation',
          'GST notices, demands and refunds',
          'And other related services',
        ],
        allItems: [
          'GST registration assistance',
          'GSTR-1 and GSTR-3B filing',
          'Monthly and quarterly compliance',
          'Input Tax Credit (ITC) reconciliation',
          'GSTR-2B reconciliation',
          'GST liability computation',
          'Sales and purchase reconciliation',
          'GST amendments and corrections',
          'GST notice and demand assistance',
          'GST refund assistance',
        ],
      },
    ],
    taxUpdates: true,
    steps: [
      { title: 'Documentation & Review', text: 'Understand your income, business transactions and applicable tax requirements.' },
      { title: 'Computation & Filing', text: 'Calculate tax liabilities, reconcile records and prepare applicable returns.' },
      { title: 'Ongoing Compliance', text: 'Assist with processing, refunds, demands and subsequent compliance requirements.' },
    ],
    cta: 'Book a Consultation',
    topic: 'Taxation & Compliance',
  },
  {
    id: 'wealth-creation',
    title: 'Wealth Creation',
    navTitle: 'Wealth Creation',
    short: 'Goal-based savings and investment solutions for life’s important milestones.',
    mobileShort: 'Goal-based savings for life’s milestones.',
    overview: [
      'Building wealth is about more than simply saving money. At Margo, we help you connect your savings and investments with your financial ambitions, life’s milestones and your family’s future.',
    ],
    whoItIsFor: 'Individuals, young professionals, parents, families and business owners looking to build long-term financial security.',
    iconName: 'Compass',
    credentials: [],
    offerTitle: 'What We Offer',
    offers: [
      {
        title: '',
        iconName: 'Compass',
        items: [
          'Goal-based savings and investments',
          'Children’s education and future planning',
          'Home ownership and major life milestones',
          'Emergency fund and savings strategies',
          'Long-term wealth accumulation',
          'Financial security for future generations',
          'Understanding inflation and compounding',
          'Periodic review of financial goals',
        ],
      },
    ],
    itemIcons: ['Target', 'GraduationCap', 'House', 'PiggyBank', 'TrendingUp', 'Users', 'Percent', 'CalendarSync'],
    questions: [
      'How much should I save and invest every month?',
      'How can I build a corpus for my child’s future?',
      'How can I plan for multiple financial goals simultaneously?',
      'How can I make my existing savings work towards my goals?',
    ],
    cta: 'Schedule a Consultation',
    topic: 'Wealth Creation',
  },
];

/* Budget & Tax Updates: add a new year at the top after each Union Budget. */

const NEW_REGIME: [string, string][] = [
  ['Up to ₹4 lakh', 'Nil'],
  ['₹4 – 8 lakh', '5%'],
  ['₹8 – 12 lakh', '10%'],
  ['₹12 – 16 lakh', '15%'],
  ['₹16 – 20 lakh', '20%'],
  ['₹20 – 24 lakh', '25%'],
  ['Above ₹24 lakh', '30%'],
];
const OLD_REGIME: [string, string][] = [
  ['Up to ₹2.5 lakh', 'Nil'],
  ['₹2.5 – 5 lakh', '5%'],
  ['₹5 – 10 lakh', '20%'],
  ['Above ₹10 lakh', '30%'],
];

export const TAX_YEARS: TaxYear[] = [
  {
    label: 'FY 2026–27',
    newSlabs: NEW_REGIME,
    oldSlabs: OLD_REGIME,
    points: [
      { title: 'Budget highlights', text: 'Income tax slabs and rates are unchanged under both regimes. The Income-tax Act, 2025 applies from 1 April 2026.' },
      { title: 'Deductions and rebates', text: 'New regime: rebate of up to ₹60,000 for taxable income up to ₹12 lakh. Standard deduction for salaried individuals: ₹75,000 (new), ₹50,000 (old).' },
      { title: 'GST and deadlines', text: 'Monthly, quarterly and annual due dates vary by taxpayer category. We confirm the dates that apply to you.' },
      { title: 'What it means for you', text: 'Comparing both regimes before filing remains important for individuals and business owners.' },
    ],
  },
  {
    label: 'FY 2025–26',
    newSlabs: NEW_REGIME,
    oldSlabs: OLD_REGIME,
    points: [
      { title: 'Budget highlights', text: 'The new regime slabs were revised: no tax up to ₹4 lakh, with the 30% rate applying above ₹24 lakh.' },
      { title: 'Deductions and rebates', text: 'New regime: rebate of up to ₹60,000 for taxable income up to ₹12 lakh. Standard deduction for salaried individuals: ₹75,000 (new), ₹50,000 (old).' },
      { title: 'GST updates', text: 'GST rates were rationalised from 22 September 2025, with most goods and services moving to 5% or 18%.' },
      { title: 'What it means for you', text: 'Options for belated or revised filings depend on your taxpayer category. We help you understand what applies.' },
    ],
  },
];

/* ---------------------------------------------------------------- Founder */

export const MEET_MARIANNE = [
  'With a background in accounting, financial management and business operations, Marianne brings a practical understanding of how financial decisions shape both personal lives and businesses.',
  'Her entrepreneurial journey led to the creation of Margo, founded on the belief that financial awareness and wealth creation should be accessible to everyone, regardless of where they are in their journey.',
  'Combining her professional qualifications with an analytical mindset and a passion for finance, she is committed to building a practice that values transparency, integrity and lasting relationships.',
  'For Marianne, Margo is more than a business. It is a vision to empower people to take ownership of their financial future.',
];

export const ABOUT_INTRO =
  'Driven by a passion for finance and entrepreneurship, Marianne founded Margo with a vision to make financial services accessible, purposeful and transparent. With a background in accounting and business operations, she brings analytical thinking and a deeply personal commitment to every client relationship.';

export const VISION = [
  'Margo was founded with a vision to make financial services accessible to individuals and families at every stage of life.',
  'From securing a child’s future to building financial independence and creating generational wealth, our purpose is to help people make informed financial decisions with confidence.',
];

export const WHY_MARGO = [
  { icon: 'Users', title: 'Personalised Attention', text: 'Understanding your ambitions, circumstances and financial priorities.' },
  { icon: 'BookOpen', title: 'Clarity Through Knowledge', text: 'Simplifying financial concepts for informed decisions.' },
  { icon: 'ShieldCheck', title: 'Trust & Transparency', text: 'Clear communication about benefits, risks, costs and commissions.' },
  { icon: 'Layers', title: 'A Holistic Approach', text: 'Investments, insurance and taxation under one roof.' },
  { icon: 'Handshake', title: 'Relationships Beyond Transactions', text: 'Continued service and meaningful client relationships.' },
  { icon: 'Sprout', title: 'Finance for Every Journey', text: 'Supporting every milestone, no matter where you begin.' },
];

export const WHO_WE_SERVE = [
  { icon: 'GraduationCap', title: 'Children & Young Learners', text: 'Building stronger financial foundations through education-focused savings and early financial awareness.' },
  { icon: 'Rocket', title: 'Young Professionals', text: 'Taking the first steps towards financial independence, investments and protection.' },
  { icon: 'House', title: 'Individuals & Families', text: 'Building wealth, protecting loved ones and preparing for life’s milestones.' },
  { icon: 'BriefcaseBusiness', title: 'Business Owners', text: 'Supporting personal investments, financial protection and taxation needs.' },
  { icon: 'Award', title: 'Seasoned Professionals', text: 'Preserving accumulated wealth and preparing for the next chapter of life.' },
];

export const PROCESS = [
  { title: 'Connect With Us', text: 'Begin your journey through a consultation, phone call or online enquiry.' },
  { title: 'Understanding Your Goals', text: 'We take the time to understand your aspirations, financial circumstances and priorities.' },
  { title: 'Exploring Your Options', text: 'Discover relevant financial solutions with clear information on benefits, risks and costs.' },
  { title: 'Taking the Next Step', text: 'Move forward with your chosen solutions, supported by a seamless onboarding process.' },
  { title: 'Continued Support', text: 'Ongoing assistance as your financial needs and life circumstances evolve.' },
];

export const VALUES = [
  { icon: 'BookOpen', title: 'Clarity & Knowledge', text: 'Simplifying financial concepts so that every decision is an informed one.' },
  { icon: 'ShieldCheck', title: 'Integrity & Transparency', text: 'Clear communication about benefits, risks, costs and commissions.' },
  { icon: 'Users', title: 'Client-Centric Approach', text: 'Your ambitions, circumstances and priorities shape how we work.' },
  { icon: 'Handshake', title: 'Long-Term Commitment', text: 'Continued service and support as your life and needs evolve.' },
];

/* ---------------------------------------------------------------- Reviews */

/** SAMPLE reviews: shown in development only. Replace with real ones and set sample: false. */
export const SAMPLE_REVIEWS: (Review & { sample: boolean; avatar?: string })[] = [
  { name: 'Ananya Iyer', city: 'Powai', service: 'Mutual Funds', avatar: 'images/avatars/a1.webp', sample: true, text: 'I had seven funds doing the same thing. Marianne trimmed it to three and set up a step-up SIP. Finally feels organised.' },
  { name: 'Rohan Mehta', city: 'Andheri', service: 'Insurance Solutions', avatar: 'images/avatars/a2.webp', sample: true, text: 'She explained term cover in ten minutes better than three agents did in three years.' },
  { name: 'Priya Nair', city: 'Thane', service: 'Insurance Solutions', avatar: 'images/avatars/a3.webp', sample: true, text: 'We found out our floater had a room-rent cap. Marianne helped us add a super top-up for our parents. Huge relief.' },
  { name: 'Suresh Patil', city: 'Dadar', service: 'Insurance Solutions', avatar: 'images/avatars/a4.webp', sample: true, text: 'I was about to surrender two old LIC policies. She showed me the numbers first. Kept one, restructured the other.' },
  { name: 'Karthik Rao', city: 'Vashi', service: 'Taxation', avatar: 'images/avatars/a5.webp', sample: true, text: 'Capital gains from shares used to scare me. Filed on time, right regime, and she explained every line.' },
  { name: 'Vikram Shah', city: 'Malad', service: 'Wealth Creation', avatar: 'images/avatars/a6.webp', sample: true, text: 'Retirement felt far away until she put it on one page. Now I know exactly what to save each month.' },
  { name: 'Meera Kulkarni', city: 'Borivali', service: 'Wealth Creation', avatar: 'images/avatars/a7.webp', sample: true, text: 'Patient and never rushed. Every question I had was answered properly.' },
  { name: 'Aditya Joshi', city: 'Goregaon', service: 'Mutual Funds', avatar: 'images/avatars/a8.webp', sample: true, text: 'Started my first SIP with her at 24. She kept it simple: one index fund, one flexi-cap, an emergency fund first.' },
  { name: 'Nikhil Desai', city: 'Bandra', service: 'Taxation', avatar: 'images/avatars/a10.webp', sample: true, text: 'Old vs new regime, worked out side by side for my salary. Saved more than I expected, without any March panic.' },
  { name: 'Farhan Shaikh', city: 'Kurla', service: 'Insurance Solutions', avatar: 'images/avatars/a12.webp', sample: true, text: 'When my father was hospitalised, she guided us through the claim on WhatsApp late at night. That is service.' },
  { name: 'Sneha Pillai', avatar: 'images/avatars/a9.webp', city: 'Chembur', service: 'Insurance Solutions', sample: true, text: 'She worked out how much cover my family actually needs. It was double what I had. Fixed in one meeting.' },
  { name: 'Rahul Verma', avatar: 'images/avatars/a11.webp', city: 'Mulund', service: 'Wealth Creation', sample: true, text: 'A full review of everything I owned. I left with a one-page plan and a clear first step.' },
  { name: 'Pooja Gupta', avatar: 'images/avatars/a13.webp', city: 'Kandivali', service: 'Mutual Funds', sample: true, text: 'Direct vs regular plans, costs, taxes: all laid out clearly. I chose with full understanding. Rare to find.' },
  { name: 'Arjun Menon', avatar: 'images/avatars/a14.webp', city: 'Navi Mumbai', service: 'Taxation', sample: true, text: 'Got a notice from the tax department and panicked. Marianne explained it calmly and sorted it in a week.' },
];

/** Sample content shows in `npm run dev` only, never in the built site. */
export const showSample = (item: { sample: boolean }) => !item.sample || import.meta.env.DEV;
