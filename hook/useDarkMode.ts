import { useEffect, useState } from 'react';

const useDarkModeHook = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedPreference = localStorage.getItem('isDarkMode');
      if (storedPreference !== null) {
        setIsDarkMode(storedPreference === 'true');
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setIsDarkMode(prefersDark);
        localStorage.setItem('isDarkMode', prefersDark.toString());
      }
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && isInitialized) {
      localStorage.setItem('isDarkMode', isDarkMode.toString());

      if (isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [isDarkMode, isInitialized]);

  return {
    isDarkMode,
    toggleDarkMode: () => setIsDarkMode((prev) => !prev),
  };
};

export default useDarkModeHook;
