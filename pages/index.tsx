import About from '@/components/about';
import AppList from '@/components/app-list';
import Header from '@/components/Header';
import List from '@/components/list';
import SEO from '@/components/SEO';
import Social from '@/components/social';
import { App, Project } from '@/data/types';
import { fetchApps } from '@/services/apps.services';
import { fetchPlaygrounds } from '@/services/playgrounds.sevices';
import { fetchProjects } from '@/services/projects.sevices';

export default function Home({
  apps,
  projects,
  playgrounds,
}: {
  apps: App[];
  projects: Project[];
  playgrounds: Project[];
}) {
  return (
    <main className="flex min-h-dvh flex-col justify-between gap-y-12 p-5">
      <SEO />
      <div className="flex flex-col gap-y-12">
        <Header />
        <About />
        <AppList items={apps} title="building now" />
        <List items={projects} title="selected works" />
        <List items={playgrounds} title="playgrounds" />
      </div>
      <Social />
    </main>
  );
}

export async function getStaticProps() {
  const apps = await fetchApps();
  const projects = await fetchProjects();
  const playgrounds = await fetchPlaygrounds();

  return {
    props: {
      apps,
      projects,
      playgrounds,
    },
  };
}
