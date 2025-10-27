import { StyleSheet } from "react-native-unistyles";

// Define light theme
const lightTheme = {
  colors: {
    background: "#FFFFFF",
    text: "#000000",
    primary: "#007AFF",
    iconTint: "#FF0000", // RED for light theme - easy to see
  },
} as const;

// Define dark theme
const darkTheme = {
  colors: {
    background: "#000000",
    text: "#FFFFFF",
    primary: "#0A84FF",
    iconTint: "#00FF00", // GREEN for dark theme - easy to see
  },
} as const;

// Configure Unistyles with themes
StyleSheet.configure({
  themes: {
    light: lightTheme,
    dark: darkTheme,
  },
  settings: {
    adaptiveThemes: false, // Allow manual theme switching for demo
    initialTheme: "light", // Start with light theme
  },
});

// Type definitions for TypeScript
declare module "react-native-unistyles" {
  export interface UnistylesThemes {
    light: typeof lightTheme;
    dark: typeof darkTheme;
  }
}
