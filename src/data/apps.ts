import type { App } from './types';

// The apps I'm building now, in display order. Previews live in src/assets/apps/<slug>.webp.
export const APPS: App[] = [
  {
    title: 'Plaid',
    slug: 'plaid',
    kind: 'app',
    tagline: 'Your streaming library on Apple TV and iPhone.',
    status: 'live',
    platform: 'iOS · tvOS',
    // TODO: description, links: { landing, webApp, appStore }
  },
  {
    title: 'Sharpit',
    slug: 'sharpit',
    kind: 'app',
    tagline: 'A training companion that tells runners what to do today.',
    status: 'live',
    platform: 'iOS',
  },
  {
    title: 'Cityfil',
    slug: 'cityfil',
    kind: 'app',
    // TODO: tagline
    status: 'live',
    platform: 'iOS',
  },
  {
    title: 'Yony',
    slug: 'yony',
    kind: 'saas',
    tagline: 'SEO articles planned, written and published for you.',
    status: 'live',
    platform: 'Web',
  },
];
