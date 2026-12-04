import { App, AppStatus } from '@/data/types';
import { urlFor } from '@/sanity/lib/image';
import Image from 'next/image';
import Container from './container';

const STATUS_LABELS: Record<AppStatus, string> = {
  live: 'live',
  beta: 'beta',
  building: 'building',
};

export default function AppList({ items, title }: { items: App[]; title: string }) {
  if (items.length === 0) return null;

  return (
    <Container number={items.length} title={title}>
      <ul className="group/list flex w-fit flex-col">
        {items.map((item) => (
          <li key={item.slug.current}>
            <a
              className="group relative flex w-fit max-w-md flex-col text-black group-hover/list:text-gray-500 hover:text-black dark:text-white dark:group-hover/list:text-gray-500 dark:hover:text-white"
              href={item.websiteUrl ?? '#'}
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="flex items-baseline gap-x-2">
                <h3 className="text-default w-75 font-semibold uppercase">{item.title}</h3>
                <span className="text-default font-mono text-gray-500">
                  {STATUS_LABELS[item.status]}
                  {item.platform && ` · ${item.platform}`}
                </span>
              </div>
              {item.tagline && (
                <p className="text-default font-medium text-gray-500">{item.tagline}</p>
              )}
              {item.mainImage && (
                <div className="absolute top-1/2 -right-3/4 flex -translate-y-1/2 items-center justify-start gap-4">
                  <div className="h-px w-20 bg-black opacity-0 group-hover:opacity-100 dark:bg-white"></div>
                  <Image
                    alt={`${item.title} preview`}
                    className="hidden h-auto w-50 object-cover group-hover:block"
                    height={1080}
                    src={urlFor(item.mainImage).toString()}
                    width={1920}
                  />
                </div>
              )}
            </a>
          </li>
        ))}
      </ul>
    </Container>
  );
}
