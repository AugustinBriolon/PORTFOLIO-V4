import type { App } from './types';

// The apps I'm building now, in display order. Previews live in src/assets/apps/<slug>.webp.
export const APPS: App[] = [
  {
    title: 'Plaid',
    slug: 'plaid',
    kind: 'app',
    tags: ['Streaming', 'iOS', 'tvOS'],
    description: 'Your streaming library on Apple TV and iPhone.',
    status: 'live',
    links: {
      // Not a landing: the web portal where a profile is managed.
      webApp: 'https://plaid-tv.pages.dev',
      appStore: 'https://apps.apple.com/app/plaid/id6834354595',
    },
  },
  {
    title: 'Sharpit',
    slug: 'sharpit',
    kind: 'app',
    tags: ['Running', 'Coaching', 'iOS'],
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
    tags: ['Running', 'Maps', 'Strava', 'iOS'],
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
    tags: ['SEO', 'Content', 'Web'],
    description:
      'Yony writes your articles, publishes them on your blog and measures what they bring back: clicks from Google and citations from AI assistants.',
    status: 'live',
    links: {
      landing: 'https://yony.app',
      webApp: 'https://app.yony.app',
    },
  },
];
