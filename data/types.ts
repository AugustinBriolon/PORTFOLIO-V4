import { Image, Slug } from 'sanity';

export interface Posts {
  slug: {
    current: string;
  };
  title: string;
}

export type Project = {
  title: string;
  slug: Slug;
  publishedAt: string;
  websiteUrl: string;
  mainImage: Image;
};

export type TypePaths = {
  slug: string;
  title: string;
};

export type TypeTypes = {
  title: string;
};

export type TypeAuthor = {
  name: string;
  websiteUrl: string;
};

export type TypeLanguage = {
  title: string;
  url: string;
};

export type TypeTestimonial = {
  author: string;
  role: string;
  quote: string;
};

export type TypeProjectVideo = {
  mp4Url: string;
  webmUrl: string;
};

export type AppStatus = 'live' | 'beta' | 'building';

export type App = {
  title: string;
  slug: Slug;
  tagline?: string;
  status: AppStatus;
  platform?: string;
  publishedAt?: string;
  websiteUrl?: string;
  mainImage?: Image;
};
