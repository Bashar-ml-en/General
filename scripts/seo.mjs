import { SITE_URL, person, papers } from '../src/data.js';

export const articleJsonLd = (p) => ({
  '@type': 'ScholarlyArticle',
  '@id': `${SITE_URL}/papers/${p.slug}/`,
  headline: p.title.length > 110 ? p.title.slice(0, 107) + '…' : p.title,
  name: p.title,
  author: p.authors.map((name) => ({ '@type': 'Person', name })),
  datePublished: p.date,
  publisher: { '@type': 'Organization', name: p.publisher },
  identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: p.doi },
  sameAs: `https://doi.org/${p.doi}`,
  url: `${SITE_URL}/papers/${p.slug}/`,
  keywords: p.keywords.join(', '),
  abstract: p.summary,
});

export const personJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: SITE_URL,
  mainEntity: {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: person.fullName,
    alternateName: person.shortName,
    jobTitle: person.role,
    image: `${SITE_URL}${person.portrait}.jpg`,
    email: `mailto:${person.email}`,
    url: SITE_URL,
    sameAs: [person.linkedin, ...papers.filter((p) => p.authors.length === 1).map((p) => `https://doi.org/${p.doi}`)],
    alumniOf: { '@type': 'CollegeOrUniversity', name: person.university },
    knowsAbout: ['Sociology', 'Social anthropology', 'Informal governance', 'Humanitarianism', 'Gender and conflict', 'Sudan', 'Quantitative methods'],
    knowsLanguage: ['ar', 'en'],
  },
  hasPart: papers.map(articleJsonLd),
});
