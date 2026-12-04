import SEO from '@/components/SEO';
import Link from 'next/link';

export default function Custom404() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-5 text-black dark:text-white">
      <SEO title="404 • Augustin Briolon" />
      <h1 className="text-default font-semibold uppercase">This page does not exist</h1>
      <Link className="text-default font-medium underline underline-offset-4" href="/">
        Back home
      </Link>
    </main>
  );
}
