"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { themes, ThemeKey } from "@/data/content";

type ThemeContextType = {
  theme: ThemeKey;
  setTheme: (t: ThemeKey) => void;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: "pink",
  setTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeKey>("pink");

  useEffect(() => {
    const stored = window.localStorage.getItem("gf-day-theme") as ThemeKey | null;
    if (stored && themes[stored]) {
      setThemeState(stored);
    }
  }, []);

  useEffect(() => {
    const vars = themes[theme];
    const root = document.documentElement;
    Object.entries(vars).forEach(([key, value]) => {
      if (key.startsWith("--")) {
        root.style.setProperty(key, value as string);
      }
    });
    window.localStorage.setItem("gf-day-theme", theme);
  }, [theme]);

  const setTheme = (t: ThemeKey) => setThemeState(t);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
