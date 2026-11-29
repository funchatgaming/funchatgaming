"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import type { Theme } from "@/types";

const STORAGE_KEY = "funchatgaming-theme";
const CHANGE_EVENT = "funchatgaming-theme-change";

function getThemeSnapshot(): Theme {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function subscribe(onStoreChange: () => void): () => void {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  media.addEventListener("change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
    media.removeEventListener("change", onStoreChange);
  };
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getThemeSnapshot, getServerSnapshot);
}

export function useThemeToggle(): { theme: Theme; toggle: () => void } {
  const theme = useTheme();
  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };
  return { theme, toggle };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useTheme();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return <div data-theme={theme} className={theme === "dark" ? "dark" : ""}>{children}</div>;
}
