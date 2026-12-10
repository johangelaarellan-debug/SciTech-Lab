import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { DEFAULT_LANGUAGE, isLikelyRtl, LanguageOption } from './languages';

interface TranslationContextValue {
  language: LanguageOption;
  setLanguage: (lang: LanguageOption) => void;
  setCustomLanguage: (name: string) => void;
  t: (text: string) => string;
  isTranslating: boolean;
  translationError: string | null;
  retryTranslation: () => void;
}

const LANG_STORAGE_KEY = 'scitech_lab_lang_v1';
const CACHE_STORAGE_KEY = 'scitech_lab_i18n_cache_v1';

type CacheMap = Record<string, Record<string, string>>;

const TranslationContext = createContext<TranslationContextValue | null>(null);

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageOption>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<LanguageOption>;
        if (parsed.code && parsed.name) {
          return {
            code: parsed.code,
            name: parsed.name,
            nativeName: parsed.nativeName || parsed.name,
            rtl: !!parsed.rtl,
          };
        }
      }
    } catch {
      // Ignore storage read error
    }
    return DEFAULT_LANGUAGE;
  });

  const [cache, setCache] = useState<CacheMap>(() => {
    try {
      const saved = localStorage.getItem(CACHE_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as CacheMap;
      }
    } catch {
      // Ignore storage read error
    }
    return {};
  });

  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);
  const [flushTick, setFlushTick] = useState(0);

  const pendingRef = useRef<Set<string>>(new Set());
  const inFlightRef = useRef<Set<string>>(new Set());
  const failedRef = useRef<Set<string>>(new Set());
  const timerRef = useRef<number | null>(null);
  const activeLangCodeRef = useRef(language.code);

  useEffect(() => {
    activeLangCodeRef.current = language.code;
    document.documentElement.lang = language.code;
    document.documentElement.dir = language.rtl ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, JSON.stringify(language));
    } catch {
      // Ignore storage write error
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(cache));
    } catch {
      // Ignore storage quota error
    }
  }, [cache]);

  const flushBatch = useCallback(async () => {
    const currentCode = language.code;
    if (currentCode === 'es') {
      pendingRef.current.clear();
      return;
    }

    const batch = Array.from(pendingRef.current).slice(0, 75);
    if (batch.length === 0) return;

    batch.forEach((s) => {
      pendingRef.current.delete(s);
      inFlightRef.current.add(s);
    });

    setIsTranslating(true);
    setTranslationError(null);

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetLanguage: language.nativeName || language.name,
          targetCode: language.code,
          texts: batch,
        }),
      });

      const data = (await response.json()) as {
        translations?: string[];
        error?: string;
      };

      if (!response.ok || !Array.isArray(data.translations)) {
        throw new Error(data.error || 'No se pudo traducir la interfaz.');
      }

      if (activeLangCodeRef.current !== currentCode) {
        return;
      }

      setCache((prev) => {
        const existing = prev[currentCode] ?? {};
        const nextLangMap = { ...existing };
        batch.forEach((sourceText, idx) => {
          const translated = data.translations?.[idx];
          if (typeof translated === 'string' && translated.trim()) {
            nextLangMap[sourceText] = translated;
          }
        });
        return {
          ...prev,
          [currentCode]: nextLangMap,
        };
      });
    } catch (err) {
      batch.forEach((s) => failedRef.current.add(s));
      const msg =
        err instanceof Error ? err.message : 'Error de conexión al traducir.';
      setTranslationError(msg);
    } finally {
      batch.forEach((s) => inFlightRef.current.delete(s));
      if (pendingRef.current.size > 0 && activeLangCodeRef.current === currentCode) {
        timerRef.current = window.setTimeout(() => {
          setFlushTick((n) => n + 1);
        }, 40);
      } else {
        setIsTranslating(false);
      }
    }
  }, [language.code, language.name, language.nativeName]);

  useEffect(() => {
    if (language.code === 'es') {
      setIsTranslating(false);
      setTranslationError(null);
      return;
    }
    if (pendingRef.current.size > 0) {
      void flushBatch();
    }
  }, [flushTick, language.code, flushBatch]);

  const scheduleFlush = useCallback(() => {
    if (timerRef.current !== null) return;
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setFlushTick((n) => n + 1);
    }, 60);
  }, []);

  const setLanguage = useCallback((lang: LanguageOption) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    pendingRef.current.clear();
    inFlightRef.current.clear();
    failedRef.current.clear();
    setTranslationError(null);
    setLanguageState(lang);
  }, []);

  const setCustomLanguage = useCallback(
    (rawName: string) => {
      const cleaned = rawName.trim();
      if (!cleaned) return;
      const slug = cleaned
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setLanguage({
        code: slug || 'custom',
        name: cleaned,
        nativeName: cleaned,
        rtl: isLikelyRtl(cleaned),
      });
    },
    [setLanguage]
  );

  const retryTranslation = useCallback(() => {
    failedRef.current.forEach((s) => pendingRef.current.add(s));
    failedRef.current.clear();
    setTranslationError(null);
    setFlushTick((n) => n + 1);
  }, []);

  const t = useCallback(
    (text: string): string => {
      if (!text || language.code === 'es') {
        return text;
      }
      const cached = cache[language.code]?.[text];
      if (cached) {
        return cached;
      }
      if (
        !pendingRef.current.has(text) &&
        !inFlightRef.current.has(text) &&
        !failedRef.current.has(text)
      ) {
        pendingRef.current.add(text);
        scheduleFlush();
      }
      return text;
    },
    [cache, language.code, scheduleFlush]
  );

  return (
    <TranslationContext.Provider
      value={{
        language,
        setLanguage,
        setCustomLanguage,
        t,
        isTranslating,
        translationError,
        retryTranslation,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
};

export function useTranslation() {
  const ctx = useContext(TranslationContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within TranslationProvider');
  }
  return ctx;
}
