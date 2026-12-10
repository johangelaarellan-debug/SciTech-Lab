import { useEffect, useState } from 'react';

interface DisplayPreferences {
  isDarkMode: boolean;
  isReadingMode: boolean;
  isLargeReadingText: boolean;
}

const STORAGE_KEY = 'scitech_lab_display_prefs_v1';

export function useDisplayPreferences() {
  const [prefs, setPrefs] = useState<DisplayPreferences>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<DisplayPreferences>;
        return {
          isDarkMode: !!parsed.isDarkMode,
          isReadingMode: !!parsed.isReadingMode,
          isLargeReadingText: !!parsed.isLargeReadingText,
        };
      }
    } catch {
      // Ignore storage read errors
    }
    return {
      isDarkMode: false,
      isReadingMode: false,
      isLargeReadingText: false,
    };
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', prefs.isDarkMode);
    root.classList.toggle('reading-mode', prefs.isReadingMode);
    root.classList.toggle('reading-large', prefs.isReadingMode && prefs.isLargeReadingText);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage write errors
    }
  }, [prefs]);

  const toggleDarkMode = () =>
    setPrefs((prev) => ({ ...prev, isDarkMode: !prev.isDarkMode }));

  const toggleReadingMode = () =>
    setPrefs((prev) => ({ ...prev, isReadingMode: !prev.isReadingMode }));

  const toggleLargeReadingText = () =>
    setPrefs((prev) => ({ ...prev, isLargeReadingText: !prev.isLargeReadingText }));

  return {
    isDarkMode: prefs.isDarkMode,
    isReadingMode: prefs.isReadingMode,
    isLargeReadingText: prefs.isLargeReadingText,
    toggleDarkMode,
    toggleReadingMode,
    toggleLargeReadingText,
  };
}
