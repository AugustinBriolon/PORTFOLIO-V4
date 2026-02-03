import { ReactNode } from 'react';
import { DarkModeProvider } from './dark-mode.provider';
import { PerformanceProvider } from './performance.provider';
import { SmoothScrollProvider } from './smooth-scroll.provider';

export const AppProvider = ({ children }: { children: ReactNode }) => {
  return (
    <PerformanceProvider>
      <DarkModeProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </DarkModeProvider>
    </PerformanceProvider>
  );
};
