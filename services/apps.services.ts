import { client } from '@/sanity/lib/client';

export const fetchApps = async () => {
  const query = `
    *[_type == "apps"] | order(orderRank) {
      title,
      slug,
      tagline,
      status,
      platform,
      publishedAt,
      websiteUrl,
      mainImage,
    }`;

  const apps = await client.fetch(query);

  return apps;
};
