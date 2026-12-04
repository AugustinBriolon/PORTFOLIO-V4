import { RocketIcon } from '@sanity/icons';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';
import { defineField, defineType } from 'sanity';

export const appType = defineType({
  name: 'apps',
  title: 'App',
  type: 'document',
  icon: RocketIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'apps' }),
    defineField({
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required().min(1).max(100),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      description: 'One short sentence shown next to the title.',
      type: 'string',
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Live', value: 'live' },
          { title: 'Beta', value: 'beta' },
          { title: 'Building', value: 'building' },
        ],
        layout: 'radio',
      },
      initialValue: 'building',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'platform',
      title: 'Platform',
      description: 'e.g. iOS, tvOS, Web',
      type: 'string',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Started At',
      type: 'date',
      options: { dateFormat: 'MM-yyyy' },
    }),
    defineField({
      name: 'websiteUrl',
      title: 'Link (App Store or website)',
      type: 'url',
      validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      description: 'Optional. Shown on hover, like selected works.',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'status', media: 'mainImage' },
  },
});
