export type Billing = 'mensal' | 'anual';

export interface Plan {
  id: string;
  name: string;
  tag?: string;
  monthly: number | null;
  highlight?: boolean;
  features: string[];
}

export interface Review {
  id: string | number;
  name: string;
  company?: string;
  rating: number;
  text: string;
  createdAt?: string;
}

export interface ReviewPayload {
  name: string;
  company: string;
  rating: number;
  text: string;
  consent: true;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  company: string;
  plan: string;
  billing: Billing;
  message: string;
  consent: true;
}
