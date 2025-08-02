import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('green');

  const themes = {
    green: {
      name: 'Green Theme',
      primary: 'text-green-600',
      primaryDark: 'text-green-800',
      bgPrimary: 'bg-green-600',
      bgPrimaryHover: 'hover:bg-green-700',
      borderPrimary: 'border-green-600',
      focusRing: 'focus:ring-green-500',
      gradient: 'from-green-500 to-green-600',
      gradientHover: 'hover:from-green-600 hover:to-green-700',
    },
    blue: {
      name: 'Blue Theme',
      primary: 'text-blue-600',
      primaryDark: 'text-blue-800',
      bgPrimary: 'bg-blue-600',
      bgPrimaryHover: 'hover:bg-blue-700',
      borderPrimary: 'border-blue-600',
      focusRing: 'focus:ring-blue-500',
      gradient: 'from-blue-500 to-blue-600',
      gradientHover: 'hover:from-blue-600 hover:to-blue-700',
    },
    purple: {
      name: 'Purple Theme',
      primary: 'text-purple-600',
      primaryDark: 'text-purple-800',
      bgPrimary: 'bg-purple-600',
      bgPrimaryHover: 'hover:bg-purple-700',
      borderPrimary: 'border-purple-600',
      focusRing: 'focus:ring-purple-500',
      gradient: 'from-purple-500 to-purple-600',
      gradientHover: 'hover:from-purple-600 hover:to-purple-700',
    },
    red: {
      name: 'Red Theme',
      primary: 'text-red-600',
      primaryDark: 'text-red-800',
      bgPrimary: 'bg-red-600',
      bgPrimaryHover: 'hover:bg-red-700',
      borderPrimary: 'border-red-600',
      focusRing: 'focus:ring-red-500',
      gradient: 'from-red-500 to-red-600',
      gradientHover: 'hover:from-red-600 hover:to-red-700',
    },
  };

  const value = {
    theme,
    setTheme,
    themes,
    currentTheme: themes[theme],
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};