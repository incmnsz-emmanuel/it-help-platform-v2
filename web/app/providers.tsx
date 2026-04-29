"use client";

import * as React from "react";
import {
  FluentProvider,
  webLightTheme,
  webDarkTheme,
  type Theme,
} from "@fluentui/react-components";
import { StylesRegistry } from "./styles-registry";

const fallback =
  '"Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';
const textStack = `var(--font-segoe-text), ${fallback}`;

const withSegoe = (theme: Theme): Theme => ({
  ...theme,
  fontFamilyBase: textStack,
  fontFamilyNumeric: textStack,
});

const lightTheme = withSegoe(webLightTheme);
const darkTheme = withSegoe(webDarkTheme);

export type ThemeMode = "system" | "light" | "dark";

const STORAGE_KEY = "theme-mode";

const ThemeModeContext = React.createContext<{
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
}>({ mode: "system", setMode: () => {} });

export const useThemeMode = () => React.useContext(ThemeModeContext);

const subscribeSystem = (callback: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
};

const getSystemSnapshot = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;

const getServerSnapshot = () => false;

export function Providers({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = React.useState<ThemeMode>("system");

  React.useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    if (saved === "light" || saved === "dark" || saved === "system") {
      setModeState(saved);
    }
  }, []);

  const setMode = React.useCallback((m: ThemeMode) => {
    setModeState(m);
    try {
      window.localStorage.setItem(STORAGE_KEY, m);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const systemDark = React.useSyncExternalStore(
    subscribeSystem,
    getSystemSnapshot,
    getServerSnapshot,
  );

  const isDark = mode === "dark" || (mode === "system" && systemDark);

  const ctx = React.useMemo(() => ({ mode, setMode }), [mode, setMode]);

  return (
    <ThemeModeContext.Provider value={ctx}>
      <StylesRegistry>
        <FluentProvider
          theme={isDark ? darkTheme : lightTheme}
          style={{ height: "100%" }}
        >
          {children}
        </FluentProvider>
      </StylesRegistry>
    </ThemeModeContext.Provider>
  );
}
