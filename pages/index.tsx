import About from '@/components/about';
import AppList from '@/components/app-list';
import Header from '@/components/Header';
import List from '@/components/list';
import SEO from '@/components/SEO';
import Social from '@/components/social';
import { APPS } from '@/data/apps';
import { ARCHIVE } from '@/data/archive';

const archive = [...ARCHIVE].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
);

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col justify-between gap-y-12 p-5">
      <SEO />
      <div className="flex flex-col gap-y-12">
        <Header />
        <About />
        <AppList items={APPS} title="currently working on" />
        <List items={archive} title="archive" />
      </div>
      <Social />
    </main>
  );
}
