import { TypeProject } from '@/data/types';
import Section from './section';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/image';

export default function ProjectList({ projects }: { projects: TypeProject[] }) {
  return (
    <Section title={`Selected works (${projects.length})`}>
      <ul className="flex flex-col">
        {projects.map((project) => (
          <a
            key={project.slug.current}
            className="group relative w-fit max-w-md gap-4"
            href={`${project.websiteUrl}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <h2 className="w-75 font-medium uppercase">{project.title}</h2>
            <div className="absolute top-1/2 -right-full flex -translate-y-1/2 items-center justify-start gap-4">
              <div className="h-px w-20 bg-black opacity-0 group-hover:opacity-100 dark:bg-white"></div>
              <Image
                alt={`Image du projet ${project.title}`}
                className="hidden h-auto w-50 object-cover group-hover:block"
                height={1080}
                src={urlFor(project.mainImage).toString()}
                width={1920}
                priority
              />
            </div>
          </a>
        ))}
      </ul>
    </Section>
  );
}
