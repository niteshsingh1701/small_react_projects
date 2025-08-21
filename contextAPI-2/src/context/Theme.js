import React, { useContext, createContext } from "react";

export const ThemeContext = createContext({
  themeMode: "light", // Default theme mode
  darkTheme: () => {}, // Function to set dark theme
  lightTheme: () => {}, // Function to set light theme
});

export const ThemeProvider = ThemeContext.Provider; // Export the provider for use in the app

export default function useTheme() {
  return useContext(ThemeContext); // Custom hook to use the ThemeContext
}
