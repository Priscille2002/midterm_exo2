import React, { createContext, ReactNode, useState } from 'react';

type Theme = {
  background: string;
  text: string;
  card: string;
  primary: string;
};

type ThemeContextType = {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
};

const themes = {
  light: {
    background: '#ffffff',
    text: '#000000',
    card: '#f0f0f0',
    primary: '#007AFF',
  },
  dark: {
    background: '#000000',
    text: '#ffffff',
    card: '#1c1c1e',
    primary: '#0A84FF',
  },
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: themes.light,
  isDark: false,
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeContext.Provider
      value={{ theme: isDark ? themes.dark : themes.light, isDark, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
