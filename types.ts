import { LucideIcon } from 'lucide-react';

export interface CompanyStats {
  foundedYear: number;
  clientsServed: string;
  supplyChainPartners: string;
}

export interface CompanyContact {
  phone: string;
  email: string;
  address: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PricingItem {
  model: string;
  name: string;
  material: string;
  price: string;
}