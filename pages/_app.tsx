import Layout from '@/layout/default';
import SmoothScrolling from '@/layout/lenis';
import '@/styles/globals.css';
import { AppProvider } from '@/utils/contexts';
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
            <SmoothScrolling>
              <Component {...pageProps} />
            </SmoothScrolling>
          </Layout>
        </AppProvider>
      )}
    </>
  );
}

export default App;
