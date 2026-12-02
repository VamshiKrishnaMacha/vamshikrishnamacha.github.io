"use client";

import { Palette } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { appearanceKey, appearanceOptions, colorSchemeQuery, isAppearance, resolveAppearance, type Appearance } from "@/data/appearance";

const AppearanceContext = createContext<{ choice: Appearance; setChoice: (value: Appearance) => void }>({
  choice: "dark",
  setChoice: () => {},
});

function readChoice(): Appearance {
  try {
    const saved = localStorage.getItem(appearanceKey);
    return isAppearance(saved) ? saved : "dark";
  } catch {
    return "dark";
  }
}

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [choice, setValue] = useState<Appearance>("dark");
  const current = useRef<Appearance>("dark");

  useEffect(() => {
    const preference = window.matchMedia(colorSchemeQuery);
    const syncPalette = () => {
      document.documentElement.dataset.theme = resolveAppearance(current.current, preference.matches);
    };
    const syncSaved = () => {
      current.current = readChoice();
      setValue(current.current);
      syncPalette();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === appearanceKey || event.key === null) syncSaved();
    };
    const frame = requestAnimationFrame(syncSaved);
    preference.addEventListener("change", syncPalette);
    window.addEventListener("storage", onStorage);
    return () => {
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", syncPalette);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function setChoice(next: Appearance) {
    current.current = next;
    setValue(next);
    document.documentElement.dataset.theme = resolveAppearance(next, matchMedia(colorSchemeQuery).matches);
    try {
      localStorage.setItem(appearanceKey, next);
    } catch {
      // Apply the choice for the current page when browser storage is unavailable.
    }
  }

  return <AppearanceContext.Provider value={{ choice, setChoice }}>{children}</AppearanceContext.Provider>;
}

export function AppearanceSelect() {
  const { choice, setChoice } = useContext(AppearanceContext);
  return <label className="appearance-select">
    <Palette size={16} aria-hidden="true" />
    <span className="sr-only">Appearance</span>
    <select value={choice} onChange={(event) => {
      if (isAppearance(event.target.value)) setChoice(event.target.value);
    }}>
      {appearanceOptions.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
    </select>
  </label>;
}
