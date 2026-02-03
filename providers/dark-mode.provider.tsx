import useDarkModeHook from '@/hook/useDarkMode';
import { createContext, ReactNode, useContext } from 'react';

const DarkModeContext = createContext<ReturnType<typeof useDarkModeHook> | null>(null);

export const DarkModeProvider = ({ children }: { children: ReactNode }) => {
  const darkMode = useDarkModeHook();
  return <DarkModeContext.Provider value={darkMode}>{children}</DarkModeContext.Provider>;
};

export const useDarkMode = () => {
  const ctx = useContext(DarkModeContext);
  if (!ctx) throw new Error('useDarkMode must be used within a DarkModeProvider');
  return ctx;
};
