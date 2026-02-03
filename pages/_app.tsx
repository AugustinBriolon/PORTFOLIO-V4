import Layout from '@/layout/default';
import { AppProvider } from '@/providers/root';
import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { usePathname } from 'next/navigation';

function App({ Component, pageProps }: AppProps) {
  const pathname = usePathname();

  return (
    <>
      {pathname === '/studio' ? (
        <Component {...pageProps} />
      ) : (
        <AppProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </AppProvider>
      )}
    </>
  );
}

export default App;
