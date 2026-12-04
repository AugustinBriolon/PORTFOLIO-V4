export type AppStatus = 'live' | 'beta' | 'building';

export type App = {
  title: string;
  slug: string;
  tagline?: string;
  status: AppStatus;
  platform?: string;
  url?: string;
};

export type ArchiveItem = {
  title: string;
  slug: string;
  kind: 'client' | 'playground';
  /** ISO date, e.g. 2024-05-01 */
  publishedAt: string;
  url?: string;
};
