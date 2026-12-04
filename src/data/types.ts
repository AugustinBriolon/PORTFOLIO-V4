export type AppStatus = 'live' | 'beta' | 'building';

/** Where an app can be reached. A link that is not set is simply not shown. */
export type AppLinks = {
  landing?: string;
  webApp?: string;
  appStore?: string;
  testFlight?: string;
};

export type AppKind = 'app' | 'saas';

export type App = {
  title: string;
  slug: string;
  kind: AppKind;
  /** Categories and platforms, shown as tags in the app's modal. */
  tags: string[];
  /** A sentence or two shown in the app's modal. */
  description: string;
  status: AppStatus;
  links?: AppLinks;
};

export type ArchiveItem = {
  title: string;
  slug: string;
  kind: 'client' | 'playground';
  /** ISO date, e.g. 2024-05-01 */
  publishedAt: string;
  url?: string;
};
