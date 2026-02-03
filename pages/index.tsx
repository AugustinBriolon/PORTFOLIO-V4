import About from '@/components/about';
import Header from '@/components/header';
import List from '@/components/list';
import SEO from '@/components/SEO';
import Social from '@/components/social';
import { Project } from '@/data/types';
import { fetchPlaygrounds } from '@/services/playgrounds.sevices';
import { fetchProjects } from '@/services/projects.sevices';

export default function Home({
  projects,
  playgrounds,
}: {
  projects: Project[];
  playgrounds: Project[];
}) {
  return (
    <main className="flex min-h-dvh flex-col justify-between gap-y-12 p-5">
      <SEO />
      <div className="flex flex-col gap-y-12">
        <Header />
        <About />
        <List items={projects} title="selected works" />
        <List items={playgrounds} title="playgrounds" />
      </div>
      <Social />
    </main>
  );
}

export async function getStaticProps() {
  const projects = await fetchProjects();
  const playgrounds = await fetchPlaygrounds();

  return {
    props: {
      projects,
      playgrounds,
    },
  };
}
