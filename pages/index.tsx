import About from '@/components/about';
import Header from '@/components/header';
import ProjectList from '@/components/project-list';
import SEO from '@/components/SEO';
import { TypeProject } from '@/data/types';
import { fetchProjects } from '@/services/projects.sevices';

export default function Home({ projects }: { projects: TypeProject[] }) {
  return (
    <main className="flex h-dvh flex-col gap-y-12 p-5">
      <SEO />
      <Header />
      <About />
      <ProjectList projects={projects} />
    </main>
  );
}

export async function getStaticProps() {
  const projects = await fetchProjects();

  return {
    props: {
      projects,
    },
  };
}
