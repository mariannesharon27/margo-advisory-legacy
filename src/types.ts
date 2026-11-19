/** Options in the lead form's "What do you need help with?" picker. */
export type LeadTopic =
  | 'Investment'
  | 'Mutual Funds'
  | 'Life Insurance'
  | 'Health Insurance'
  | 'Tax / ITR'
  | 'Full Review';


export interface ServiceItem {
  id: string;
  title: string;
  /** One line for cards. */
  short: string;
  /** Page headline line under the title. */
  tagline: string;
  description: string;
  details: string[];
  keyQuestions: string[];
  whoItIsFor: string;
  iconName: string;
  category: string;
  image: string;
  imageAlt: string;
  /** Lead-form topic this service pre-selects. */
  topic: LeadTopic;
}

export interface JargonTerm {
  term: string;
  category: string;
  jargonDefinition: string;
  margoTranslation: string;
  whyItMatters: string;
}

export interface ClarityPath {
  id: string;
  label: string;
  question: string;
  margoPerspective: string;
  actionSteps: string[];
  recommendedServices: string[];
  topic: LeadTopic;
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
