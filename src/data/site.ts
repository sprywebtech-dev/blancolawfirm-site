/** Business details used in the header, footer, contact page, schema and forms. Change them here only. */
export const SITE = {
  url: 'https://theblancolawfirm.com',
  domain: 'theblancolawfirm.com',
  name: 'The Blanco Law Firm',
  legalName: 'The Blanco Law Firm, PC',
  phone: '661-810-2027',
  phoneHref: 'tel:+16618102027',
  fax: '888-611-2060',
  email: 'ablanco@theblancolawfirm.com',
  street: '535 N. Brand Boulevard, Suite 700',
  city: 'Glendale',
  region: 'CA',
  postalCode: '91203',
  lejeuneUrl: 'https://lejeunejustice.theblancolawfirm.com/',
} as const;

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Team', href: '/team/' },
  { label: 'Contact', href: '/contact/' },
] as const;

/** Cloudflare Turnstile site key. Empty = off; set it at go-live (docs/DEPLOYMENT.md). */
export const TURNSTILE_SITEKEY = '0x4AAAAAAG_76lyXPcE9KknJ';
