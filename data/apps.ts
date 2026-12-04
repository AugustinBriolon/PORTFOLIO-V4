import { App } from './types';

// The apps I'm building now, in display order.
export const APPS: App[] = [
  {
    title: 'Plaid',
    slug: 'plaid',
    image: '/apps/plaid.webp',
    tagline: 'Your streaming library on Apple TV and iPhone.',
    status: 'live',
    platform: 'iOS · tvOS',
    // TODO: App Store link
  },
  {
    title: 'Sharpit',
    slug: 'sharpit',
    image: '/apps/sharpit.webp',
    tagline: 'A training companion that tells runners what to do today.',
    status: 'building',
    platform: 'iOS',
  },
  {
    title: 'Cityfil',
    slug: 'cityfil',
    image: '/apps/cityfil.webp',
    // TODO: tagline
    status: 'building',
    platform: 'iOS',
  },
  {
    title: 'Yony',
    slug: 'yony',
    image: '/apps/yony.webp',
    tagline: 'SEO articles planned, written and published for you.',
    status: 'beta',
    platform: 'Web',
  },
];
