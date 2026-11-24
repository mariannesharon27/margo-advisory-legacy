/** Options in the enquiry form's "Service you need" picker. */
export type LeadTopic = 'Mutual Funds' | 'Insurance Solutions' | 'Taxation & Compliance' | 'Wealth Creation' | 'General Enquiry';

export interface OfferGroup {
  title: string;
  /** Provider or other small line under the title. */
  note?: string;
  iconName: string;
  /** Registration shown as a small verified label. */
  credential?: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  /** Full name: cards, page heading, breadcrumb. */
  title: string;
  /** Short name: menu, sidebar, footer. */
  navTitle: string;
  /** Small note after the name in the menu. */
  navNote?: string;
  short: string;
  tagline?: string;
  overview: string[];
  whoItIsFor?: string;
  iconName: string;
  /** Verified labels under the service overview. */
  credentials: string[];
  offerTitle: string;
  offers: OfferGroup[];
  /** Icons for the items of a single-group offer, in order. */
  itemIcons?: string[];
  support?: string[];
  questions?: string[];
  steps?: { title: string; text: string }[];
  /** Shows the financial-year Budget & Tax Updates section. */
  taxUpdates?: boolean;
  disclaimer?: string;
  cta: string;
  topic: LeadTopic;
}

export interface TaxYear {
  label: string;
  newSlabs: [string, string][];
  oldSlabs: [string, string][];
  points: { title: string; text: string }[];
}

export interface Review {
  name: string;
  city: string;
  service: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface FaqGroup {
  title: string;
  items: Faq[];
}
