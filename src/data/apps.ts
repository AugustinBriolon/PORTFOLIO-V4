import type { App } from './types';

// The apps I'm building now, in display order. Previews live in src/assets/apps/<slug>.webp.
export const APPS: App[] = [
  {
    title: 'Plaid',
    slug: 'plaid',
    kind: 'app',
    platforms: ['iOS', 'tvOS'],
    description: 'Your streaming library on Apple TV and iPhone.',
    status: 'live',
    links: {
      landing: 'https://plaidtv.com',
      // Not a landing: the web portal where a profile is managed.
      webApp: 'https://app.plaidtv.com',
      appStore: 'https://apps.apple.com/app/plaid/id6834354595',
    },
  },
  {
    title: 'Sharpit',
    slug: 'sharpit',
    kind: 'app',
    platforms: ['iOS', 'Web'],
    description:
      'An endurance coach that builds your week towards your race, re-reads it every morning and adjusts it with you, reasons included.',
    status: 'live',
    links: {
      landing: 'https://sharpit.app',
      webApp: 'https://web.sharpit.app',
      appStore: 'https://apps.apple.com/app/sharpit/id6815704395',
    },
  },
  {
    title: 'Cityfil',
    slug: 'cityfil',
    kind: 'app',
    platforms: ['iOS', 'Web'],
    description:
      "Connect Strava and Cityfil shows how much of each city you've already run, then plans a route through the streets you haven't.",
    status: 'live',
    links: {
      landing: 'https://cityfil.run',
      webApp: 'https://app.cityfil.run',
      appStore: 'https://apps.apple.com/app/id6819734478',
    },
  },
  {
    title: 'Yony',
    slug: 'yony',
    kind: 'saas',
    platforms: ['Web'],
    description:
      'Yony writes your articles, publishes them on your blog and measures what they bring back: clicks from Google and citations from AI assistants.',
    status: 'live',
    links: {
      landing: 'https://yony.app',
      webApp: 'https://app.yony.app',
    },
  },
  {
    title: 'Serpio',
    slug: 'serpio',
    kind: 'app',
    platforms: ['iOS'],
    description:
      'Your Search Console reports on iPhone and iPad: what moved, why your clicks changed and what to do first.',
    status: 'beta',
    links: {
      landing: 'https://serpio.august1.dev',
    },
  },
];
