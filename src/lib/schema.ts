import { SITE } from '../data/site';
import type { Faq } from '../data/faqs';

const businessId = `${SITE.url}/#business`;
const websiteId = `${SITE.url}/#website`;

const business = {
  '@type': 'LegalService',
  '@id': businessId,
  name: SITE.name,
  legalName: SITE.legalName,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/icon-512.png`,
  image: `${SITE.url}/og-image.jpg`,
  telephone: '+1-661-810-2027',
  faxNumber: '+1-888-611-2060',
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.street,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: 'US',
  },
  areaServed: { '@type': 'State', name: 'California' },
  knowsAbout: ['Traumatic brain injury', 'Spinal cord injury', 'Catastrophic injury', 'Wrongful death', 'Camp Lejeune Justice Act'],
  founder: { '@type': 'Person', name: 'Alejandro Blanco', jobTitle: 'Trial Lawyer', url: `${SITE.url}/about/` },
};

type Options = { title: string; description: string; url: string; crumb?: string; faqs?: Faq[]; extra?: Record<string, unknown>[] };

export function pageGraph({ title, description, url, crumb, faqs, extra = [] }: Options) {
  const graph: Record<string, unknown>[] = [
    business,
    { '@type': 'WebSite', '@id': websiteId, url: `${SITE.url}/`, name: SITE.name, inLanguage: 'en-US', publisher: { '@id': businessId } },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'en-US', isPartOf: { '@id': websiteId }, about: { '@id': businessId } },
  ];
  if (crumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: crumb, item: url },
      ],
    });
  }
  if (faqs) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': [...graph, ...extra] };
}

export const service = (name: string, description: string) => ({
  '@type': 'Service', name, description, provider: { '@id': businessId }, areaServed: { '@type': 'State', name: 'California' },
});

export const person = (name: string, jobTitle: string, path: string) => ({
  '@type': 'Person', name, jobTitle, url: `${SITE.url}${path}`, worksFor: { '@id': businessId },
});
