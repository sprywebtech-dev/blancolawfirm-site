import type { ImageMetadata } from 'astro';
import alejandro from '../assets/images/team/alejandro-blanco.webp';
import rossana from '../assets/images/team/rossana-zubrzycki.webp';
import charles from '../assets/images/team/charles-bennett.webp';
import ilya from '../assets/images/team/ilya-lerma.webp';
import kyle from '../assets/images/team/kyle-sherman.webp';
import brett from '../assets/images/team/brett-turnbull.webp';
import jamie from '../assets/images/team/jamie-holland.webp';
import monica from '../assets/images/team/monica-muehsam.webp';
import melina from '../assets/images/team/melina-lara.webp';

export type TeamMember = {
  name: string;
  /** firm name or job title */
  role: string;
  location?: string;
  image: ImageMetadata;
  /** profile page here, or the attorney's own firm */
  href: string;
  /** shown in the home page grid */
  onHome?: boolean;
  /** location on the home page, where the original differs from the Team page */
  homeLocation?: string;
};

export const TEAM: TeamMember[] = [
  { name: 'Alejandro Blanco', role: 'The Blanco Law Firm', location: 'Glendale, California', homeLocation: 'Valencia, California', image: alejandro, href: '/about/', onHome: true },
  { name: 'Rossana Zubrzycki', role: 'The Blanco Law Firm', location: 'Glendale, California', image: rossana, href: '/rossana-zubrzycki-blanco/' },
  { name: 'Charles Bennett', role: 'Bennett Injury Law', location: 'Dallas, Texas', image: charles, href: 'https://www.bennettinjurylaw.com/', onHome: true },
  { name: 'Ilya Lerma', role: 'Law Offices of Ilya E. Lerma', location: 'Phoenix, Arizona', image: ilya, href: 'https://ilyalaw.com/', onHome: true },
  { name: 'Kyle Sherman', role: 'Brandt & Sherman', location: 'Lafayette, Louisiana', image: kyle, href: 'https://brandtsherman.com/', onHome: true },
  { name: 'Brett Turnbull', role: 'Turnbull, Holcomb & LeMoine, PC', location: 'Birmingham, Alabama', image: brett, href: 'https://www.turnbulllawfirm.com/', onHome: true },
  { name: 'Jamie Holland', role: 'Holland Law', location: 'Jacksonville, Florida', image: jamie, href: 'https://jamieholland.law/', onHome: true },
  { name: 'Monica Muehsam', role: 'Paralegal', image: monica, href: '/monica-muehsam/' },
  { name: 'Melina Lara', role: 'Paralegal', image: melina, href: '/melina-lara/' },
];
