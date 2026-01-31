import { ReactNode } from 'react';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <div className="max-w-screen-3xl mx-auto overflow-hidden">{children}</div>
      <Analytics />
      <SpeedInsights />
    </>
  );
};

export default Layout;
