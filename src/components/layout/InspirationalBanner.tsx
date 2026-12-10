import React, { useEffect, useState } from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { INSPIRATIONAL_QUOTES } from '../../data/curriculumData';
import { useTranslation } from '../../i18n/TranslationContext';

interface InspirationalBannerProps {
  isReadingMode?: boolean;
}

export const InspirationalBanner: React.FC<InspirationalBannerProps> = ({
  isReadingMode = false,
}) => {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (isReadingMode) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [isReadingMode]);

  const current = INSPIRATIONAL_QUOTES[index];

  return (
    <section
      aria-label={t('Frase inspiradora de ciencia y tecnología')}
      className={`rounded-2xl px-4 py-3.5 shadow-sm transition-colors sm:px-6 ${
        isReadingMode
          ? 'border border-amber-200/80 bg-[#F4EAD5] text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100'
          : 'bg-slate-900 text-white dark:border dark:border-slate-800 dark:bg-slate-900'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p
            className={`flex items-center gap-1.5 text-[11px] font-medium ${
              isReadingMode
                ? 'text-amber-800 dark:text-amber-300'
                : 'text-cyan-400'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t(current.pillar)}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums opacity-75">
              {index + 1}/{INSPIRATIONAL_QUOTES.length}
            </span>
          </p>
          <p
            className={`mt-1 text-sm font-medium leading-snug sm:text-base ${
              isReadingMode
                ? 'text-stone-900 dark:text-stone-100'
                : 'text-slate-100'
            }`}
          >
            “{t(current.text)}”
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length)}
          className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition-colors ${
            isReadingMode
              ? 'bg-amber-200/60 text-stone-800 hover:bg-amber-200 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white'
          }`}
          aria-label={t('Siguiente frase inspiradora')}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
};
