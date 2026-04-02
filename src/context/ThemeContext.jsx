import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [activeTheme, setActiveTheme] = useState('dark-luxury');

  const updateTheme = (themeName) => {
    setActiveTheme(themeName);
    // In future versions, this will map to dynamic CSS variables
    // document.documentElement.setAttribute('data-theme', themeName);
  };

  useEffect(() => {
    // This will eventually fetch the active theme from the Backend API
    // fetch("https://api.yourdomain.com/theme/active")
  }, []);

  return (
    <ThemeContext.Provider value={{ activeTheme, updateTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
