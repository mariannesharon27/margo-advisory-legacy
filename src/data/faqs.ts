import type { FaqGroup } from '../types';

/* Every FAQ on the site, worded by the client (Margo.docx). */

/** FAQ page: five categories, numbered straight through. */
export const FAQ_GROUPS: FaqGroup[] = [
  { title: "General Information", items: [
    { q: "What services does Margo offer?", a: "Margo brings together mutual fund distribution, life, health and general insurance, income tax filing and goal-based wealth creation solutions under one roof." },
    { q: "Is Margo suitable for first-time investors?", a: "Absolutely. I believe financial independence begins with the decision to start, irrespective of your income or accumulated wealth. Every financial journey deserves equal attention." },
    { q: "How is Margo compensated?", a: "As a mutual fund distributor and insurance agent, I receive applicable commissions from fund houses and insurance companies. Taxation and other applicable service charges are communicated before proceeding." },
    { q: "Can you review insurance policies I purchased elsewhere?", a: "Yes. I can help you understand your existing policies, including their coverage, benefits, exclusions and conditions, so you can assess whether they meet your current requirements." },
    { q: "What should I prepare for my initial consultation?", a: "Nothing formal. A basic understanding of your income, monthly expenses, existing investments and insurance policies is sufficient to get started. We do not request PAN, Aadhaar or bank details through our website’s enquiry form." },
  ] },
  { title: "Mutual Funds & Wealth Creation", items: [
    { q: "How much money do I need to start investing?", a: "You do not need a substantial amount to begin. Many mutual fund schemes offer SIPs starting from ₹500, with some accepting even smaller amounts. Starting early and maintaining consistency can make a meaningful difference over time." },
    { q: "What is the difference between direct and regular mutual funds?", a: "Direct plans are purchased without a distributor and generally have lower expense ratios. Regular plans are available through mutual fund distributors and include distribution-related expenses. Margo facilitates investments through regular plans and provides associated servicing support." },
    { q: "Can mutual funds guarantee returns?", a: "No. Mutual fund investments are subject to market risks. Returns depend on market performance, the underlying investments and the investment period." },
    { q: "Does Margo provide stock recommendations?", a: "No. Margo operates as an AMFI-registered mutual fund distributor and does not provide individual stock recommendations or SEBI-registered investment advisory services." },
    { q: "What is a Step-Up SIP?", a: "A Step-Up SIP allows you to increase your investment contribution periodically. It is a useful way to gradually increase your savings as your income grows." },
    { q: "How can I start building wealth for my child’s future?", a: "I strongly believe that financial planning for children should begin early. Starting with consistent savings and exploring suitable long-term investment options can help parents prepare for education and other important milestones." },
    { q: "How often should I review my investments?", a: "A periodic review, particularly when your income, responsibilities or financial goals change, can help you understand whether your investments remain aligned with your objectives." },
  ] },
  { title: "Insurance Solutions", items: [
    { q: "What types of insurance does Margo offer?", a: "Margo facilitates life insurance through LIC and health and general insurance through ICICI Lombard, subject to available products and eligibility." },
    { q: "How much life insurance coverage do I need?", a: "Your coverage requirements depend on your income, financial responsibilities, outstanding liabilities and your family’s future needs. Insurance should be viewed as financial protection rather than simply another expense." },
    { q: "Should I discontinue an existing insurance policy?", a: "Not necessarily. It is important to understand the existing benefits, surrender charges, maturity value and coverage implications before making any changes." },
    { q: "Is my employer-provided health insurance sufficient?", a: "Employer-provided coverage is valuable, but it may have limitations and is often linked to your employment. Having independent health insurance can provide additional financial protection." },
    { q: "What is a super top-up health insurance policy?", a: "A super top-up policy provides additional health coverage once eligible medical expenses during the policy year exceed a specified deductible, subject to policy terms." },
    { q: "Can I arrange health insurance for my parents?", a: "Yes. Coverage options depend on their age, medical history and insurer eligibility criteria. Understanding waiting periods, exclusions and policy conditions is particularly important." },
    { q: "Does Margo assist with insurance claims?", a: "Yes. I believe client relationships extend beyond purchasing a policy. Margo provides assistance with claim-related documentation and procedures, while claim approval remains subject to the insurer’s terms and assessment." },
  ] },
  { title: "Taxation", items: [
    { q: "Who should file an Income Tax Return?", a: "Income tax filing requirements depend on your income, sources of earnings and applicable statutory provisions. Filing may also be beneficial for maintaining financial records, claiming refunds and documenting income." },
    { q: "What documents are required for ITR filing?", a: "Depending on your income sources, documents may include PAN, Aadhaar, Form 16, bank statements, AIS, Form 26AS, investment proofs and capital gains statements." },
    { q: "Which is better — the old or new tax regime?", a: "There is no universal answer. The appropriate regime depends on your income structure, eligible deductions and exemptions. I assess the applicable tax liability under both regimes, where permitted, before proceeding with your filing." },
    { q: "Can Margo assist with income tax notices?", a: "Margo can assist in understanding the notice and reviewing relevant documentation. Matters requiring specialised representation or legal expertise may need referral to an appropriate professional." },
  ] },
  { title: "Getting Started", items: [
    { q: "How do I begin my journey with Margo?", a: "You can connect with Margo through our website, phone, email or WhatsApp. We begin by understanding your requirements and outlining the next steps based on the services you need." },
  ] },
];

/** FAQs shown on each service page. */
export const SERVICE_FAQS: Record<string, FaqGroup[]> = {
  'mutual-funds': [
  { title: "Mutual Funds", items: [
    { q: "Can you help me understand my existing mutual fund investments?", a: "Yes. We can help you understand your existing holdings, fund categories, associated risks, costs and investment objectives, enabling you to make informed decisions." },
    { q: "What is the difference between direct and regular mutual fund plans?", a: "Direct plans are purchased without a distributor and generally have lower expense ratios. Regular plans include distribution and servicing support. At Margo, we facilitate investments through regular plans and assist you throughout your investment journey." },
    { q: "What is a Step-Up SIP and how does it work?", a: "A Step-Up SIP allows you to increase your investment contribution periodically. As your income grows, gradually increasing your SIP can help you work towards your long-term financial goals." },
    { q: "What is a Systematic Investment Plan (SIP)?", a: "A SIP allows you to invest a fixed amount in a mutual fund at regular intervals. It encourages disciplined investing and helps you gradually work towards your financial goals." },
    { q: "What is a Systematic Withdrawal Plan (SWP)?", a: "An SWP allows you to withdraw a specified amount from your mutual fund investments at regular intervals. It can help manage cash flow while the remaining investment continues to be subject to market performance." },
    { q: "What is a Systematic Transfer Plan (STP)?", a: "An STP allows you to periodically transfer money from one mutual fund scheme to another within the same fund house, helping you manage investment allocation gradually." },
    { q: "What is a Specialized Investment Fund (SIF)?", a: "A SIF is a SEBI-regulated investment product offering more sophisticated and flexible investment strategies than traditional mutual funds. It generally requires a minimum investment of ₹10 lakh per AMC, with exceptions for accredited investors, and may involve greater complexity and risk." },
    { q: "What is a lump-sum investment?", a: "A lump-sum investment involves investing a single amount rather than making periodic contributions through a SIP." },
    { q: "Can I invest in mutual funds for my child’s education?", a: "Yes. Starting early and investing consistently can help you build a financial foundation for your child’s education and future aspirations." },
    { q: "Can I withdraw my mutual fund investments at any time?", a: "Most open-ended mutual funds allow redemptions, subject to applicable exit loads, lock-in periods, taxation and scheme conditions." },
    { q: "Are mutual fund returns guaranteed?", a: "No. Mutual fund investments are market-linked, and returns may fluctuate depending on market conditions and scheme performance." },
  ] },
  ],
  'insurance-solutions': [
  { title: "Life Insurance", items: [
    { q: "How much life insurance cover do I need?", a: "Your cover should account for your income, outstanding loans, family expenses, children’s education and future financial commitments. We help you understand how much protection your family may need." },
    { q: "What is the difference between term insurance and traditional life insurance?", a: "Term insurance primarily provides financial protection, while traditional plans may combine life cover with savings and maturity benefits. The choice depends on your financial requirements and objectives." },
    { q: "Can I buy a life insurance policy for my child?", a: "Yes. Depending on eligibility, there are insurance plans designed to support milestones such as higher education and other future financial needs." },
    { q: "What happens if I stop paying my LIC premiums?", a: "Depending on your policy terms, it may lapse or continue with reduced benefits. We can help you understand the available options before you make a decision." },
    { q: "Can you assist with existing LIC policies and claims?", a: "Yes. We assist with understanding existing policies, maturity benefits, nomination changes, revival of eligible policies and claim documentation." },
  ] },
  { title: "Health Insurance", items: [
    { q: "Do I need personal health insurance if my employer already provides coverage?", a: "Employer-provided insurance may have coverage limitations and may not continue when you change jobs. A personal health insurance policy provides protection independent of your employment, subject to its terms." },
    { q: "Can I include my parents and children in my health insurance?", a: "Yes, subject to policy eligibility. Depending on their age, medical history and coverage requirements, a family floater or separate individual policies may be more appropriate." },
    { q: "Can I get health insurance if I have an existing medical condition?", a: "Yes, subject to the insurer’s underwriting requirements. Pre-existing conditions may have specific waiting periods or coverage restrictions, which should be understood before purchasing a policy." },
    { q: "What is a super top-up health insurance plan?", a: "A super top-up provides additional financial protection when eligible medical expenses accumulated during a policy year exceed a specified deductible." },
    { q: "What is the difference between cashless and reimbursement claims?", a: "Under cashless treatment, the insurer settles approved medical expenses directly with the hospital. Under reimbursement, you pay the hospital first and submit the required documents to claim eligible expenses from the insurer." },
  ] },
  ],
  taxation: [
  { title: "Income Tax", items: [
    { q: "Should I choose the old or new tax regime?", a: "We compare your tax liability under both regimes, where eligible, considering your income, investments and applicable deductions." },
    { q: "How does the annual Budget affect my taxes?", a: "We explain changes in tax slabs, rebates, exemptions and deductions applicable to the financial year and their impact on your income." },
    { q: "Can you file my ITR if I have multiple sources of income?", a: "Yes. We assist with salary, freelance income, rental income, interest, dividends and capital gains within our service scope." },
    { q: "Why has my income tax refund not been credited?", a: "We help check return processing, e-verification, bank validation and outstanding demands to identify possible reasons for delays." },
    { q: "What should I do if I receive an income tax demand?", a: "We help you understand the demand, identify discrepancies and assist with applicable responses or rectification requests." },
  ] },
  { title: "GST", items: [
    { q: "When do I need to register for GST?", a: "GST registration depends on your turnover, business activities, location and applicable mandatory registration provisions. We help you understand your eligibility and obligations." },
    { q: "What is the difference between GSTR-1 and GSTR-3B?", a: "GSTR-1 reports outward supplies, while GSTR-3B summarises tax liabilities, eligible input tax credit and tax payments." },
    { q: "Can I claim GST paid on my business purchases?", a: "Eligible registered businesses can claim Input Tax Credit on qualifying purchases, subject to GST provisions and documentation requirements." },
    { q: "What happens if my GST records do not match GSTR-2B?", a: "We assist in identifying discrepancies between your purchase records and GSTR-2B, including missing invoices and differences in tax amounts." },
    { q: "Can you help if I have missed a GST filing deadline or received a notice?", a: "Yes. We help you understand pending compliance requirements, applicable late fees, interest and available corrective measures. Complex matters may require specialist assistance." },
  ] },
  ],
  // Written for the site from the page's "Questions We'll Answer"; the client should review the answers.
  'wealth-creation': [
  { title: "Wealth Creation", items: [
    { q: "How much should I save and invest every month?", a: "It depends on your income, expenses, existing commitments and the goals you are working towards. We help you understand your monthly cash flow and how a regular saving or investment amount can fit into your budget." },
    { q: "How can I build a corpus for my child’s future?", a: "Starting early and saving consistently can make a meaningful difference. We help you estimate the amount you may need for education and other milestones, and explore suitable long-term savings and investment options." },
    { q: "How can I plan for multiple financial goals simultaneously?", a: "Listing your goals with their timelines and priorities helps you allocate savings to each of them. Short-term and long-term goals may need different approaches, and we help you understand the options for each." },
    { q: "How can I make my existing savings work towards my goals?", a: "We review your existing savings, investments and insurance policies to understand how they align with your goals, and help you identify any gaps." },
  ] },
  ],
};
