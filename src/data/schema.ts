// Structured data (JSON-LD) shared by every page.
// The Person node has a stable @id so the homepage, blog posts and other pages all
// point at the same person entity instead of each describing someone new.
import r from './resume';

export const SITE = 'https://istihadrabbi.com';
export const PERSON_ID = `${SITE}/#istihad-rabbi`;
export const WEBSITE_ID = `${SITE}/#website`;

// Used for the homepage title, meta description and Person description.
export const homeTitle = `${r.name} | ${r.title} in Los Angeles`;
export const homeDescription = `${r.name} is a Los Angeles digital marketing analyst with 2+ years running Google Ads, Meta Ads, SEO and GA4 analytics, managing $15K+ monthly budgets.`;

export const sameAs: string[] = [r.linkedin, ...(r.profiles ?? []).map((p: { url: string }) => p.url)];

export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: r.name,
  url: `${SITE}/`,
  image: `${SITE}/images/profile.webp`,
  jobTitle: r.title,
  description: `Digital marketing analyst in Los Angeles with 2+ years running Google Ads, Meta Ads, SEO and GA4 analytics, managing $15K+ monthly ad budgets.`,
  email: `mailto:${r.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Los Angeles', addressRegion: 'CA', addressCountry: 'US' },
  alumniOf: [...new Set(r.education.map((e: { school: string }) => e.school))].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
  knowsAbout: ['Google Ads', 'Meta Ads', 'SEO', 'GA4', 'Marketing Analytics', ...r.skills.flatMap((s: { items: string[] }) => s.items)]
    .filter((v, i, a) => a.indexOf(v) === i)
    .slice(0, 20),
  sameAs,
};

export const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE}/`,
  name: r.name,
  publisher: { '@id': PERSON_ID },
};
