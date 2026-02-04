import { Project } from '@/data/types';
import { urlFor } from '@/sanity/lib/image';
import Image from 'next/image';
import Container from './container';

export default function List({ items, title }: { items: Project[]; title: string }) {
  return (
    <Container number={items.length} title={title}>
      <ul className="group/list flex w-fit flex-col">
        {items.map((item) => (
          <a
            key={item.slug.current}
            className="group relative w-fit max-w-md gap-4 text-black group-hover/list:text-gray-500 hover:text-black dark:text-white dark:group-hover/list:text-gray-500 dark:hover:text-white"
            href={`${item.websiteUrl}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <p className="text-default absolute top-0 -left-3 hidden -translate-x-full font-medium uppercase group-hover:block">
              {new Date(item.publishedAt).getFullYear()}
            </p>
            <h2 className="text-default w-75 font-semibold uppercase">{item.title}</h2>
            <div className="absolute top-1/2 -right-3/4 flex -translate-y-1/2 items-center justify-start gap-4">
              <div className="h-px w-20 bg-black opacity-0 group-hover:opacity-100 dark:bg-white"></div>
              <Image
                alt={`Image du ${title} ${item.title}`}
                className="hidden h-auto w-50 object-cover group-hover:block"
                height={1080}
                loading="eager"
                preload={true}
                src={urlFor(item.mainImage).toString()}
                width={1920}
              />
            </div>
          </a>
        ))}
      </ul>
    </Container>
  );
}
