import type { AppKind, AppLinks } from './types';

export const KIND_LABELS: Record<AppKind, string> = { app: 'App', saas: 'SaaS' };

/** Also the order links are shown in. */
export const LINK_LABELS: Record<keyof AppLinks, string> = {
  landing: 'Landing',
  webApp: 'Web app',
  appStore: 'App Store',
  testFlight: 'TestFlight',
};
