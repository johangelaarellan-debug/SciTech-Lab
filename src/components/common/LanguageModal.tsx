import React, { useMemo, useState } from 'react';
import { Check, Globe, Search, Sparkles, X } from 'lucide-react';
import { WORLD_LANGUAGES } from '../../i18n/languages';
import { useTranslation } from '../../i18n/TranslationContext';

interface LanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LanguageModal: React.FC<LanguageModalProps> = ({ isOpen, onClose }) => {
  const { language, setLanguage, setCustomLanguage, t } = useTranslation();
  const [query, setQuery] = useState('');

  const filteredLanguages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WORLD_LANGUAGES;
    return WORLD_LANGUAGES.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.nativeName.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setCustomLanguage(query);
    setQuery('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-3xl border border-slate-200 bg-white pb-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" aria-hidden="true" />

        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <Globe className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
            <div>
              <h2 id="language-modal-title" className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {t('Idioma de la aplicación')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('Traduce todo el contenido a cualquier idioma')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label={t('Cerrar selector de idioma')}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 pt-4 space-y-4">
          <form onSubmit={handleApplyCustom} className="space-y-2">
            <label htmlFor="language-search-input" className="sr-only">
              {t('Buscar o escribir cualquier idioma')}
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="language-search-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('Buscar o escribir cualquier idioma (ej. Latín, Maya, Italiano)...')}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
                />
              </div>
              {query.trim() && (
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('Traducir')}</span>
                </button>
              )}
            </div>
          </form>

          <div className="max-h-[52vh] overflow-y-auto pr-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {filteredLanguages.map((item) => {
              const isSelected = language.code === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLanguage(item);
                    setQuery('');
                    onClose();
                  }}
                  className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100'
                      : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{item.nativeName}</p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {item.name} · {item.code.toUpperCase()}
                    </p>
                  </div>
                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  )}
                </button>
              );
            })}

            {filteredLanguages.length === 0 && query.trim() && (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-300 p-5 text-center dark:border-slate-700">
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {t('¿No aparece en la lista? Pulsa el botón de abajo para traducir directamente a:')}{' '}
                  <strong className="text-slate-900 dark:text-white">{query.trim()}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCustomLanguage(query);
                    setQuery('');
                    onClose();
                  }}
                  className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>{t('Traducir a')} “{query.trim()}”</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
