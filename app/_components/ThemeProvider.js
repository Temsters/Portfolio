"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const ThemeContext = createContext(null);
const storageKey = "portfolio-theme";
const listeners = new Set();

function getSavedTheme() {
  const savedTheme = window.localStorage.getItem(storageKey);
  return savedTheme === "dark" || savedTheme === "light" ? savedTheme : null;
}

function getThemeSnapshot() {
  if (typeof window === "undefined") {
    return "light";
  }

  return (
    getSavedTheme() ??
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
}

function subscribeToTheme(onChange) {
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  const updateSystemTheme = () => {
    if (getSavedTheme() === null) {
      onChange();
    }
  };

  listeners.add(onChange);
  preference.addEventListener("change", updateSystemTheme);

  return () => {
    listeners.delete(onChange);
    preference.removeEventListener("change", updateSystemTheme);
  };
}

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    () => "light",
  );

  const toggleTheme = () => {
    const nextTheme = getThemeSnapshot() === "dark" ? "light" : "dark";
    window.localStorage.setItem(storageKey, nextTheme);
    listeners.forEach((listener) => listener());
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
