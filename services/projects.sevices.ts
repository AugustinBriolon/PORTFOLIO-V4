import { client } from '@/sanity/lib/client';

export const fetchProjects = async () => {
  const query = `
    *[_type == "projects"] | order(orderRank) {
      title,
      slug,
      mainImage,
      publishedAt,
      websiteUrl,
    }`;

  const projects = await client.fetch(query);

  return projects;
};
