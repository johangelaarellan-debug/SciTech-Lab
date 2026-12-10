import { useState } from 'react';
import { Award, BookOpenText, Globe, Loader2, Moon, RefreshCw, Sun, Type } from 'lucide-react';
import { GamificationDrawer } from './components/common/GamificationDrawer';
import { LanguageModal } from './components/common/LanguageModal';
import { OfflineIndicator } from './components/common/OfflineIndicator';
import { PWAInstallButton } from './components/common/PWAInstallButton';
import { BottomNav } from './components/layout/BottomNav';
import { InspirationalBanner } from './components/layout/InspirationalBanner';
import { Module1Knowledge } from './components/modules/Module1Knowledge';
import { Module2ScientificMethod } from './components/modules/Module2ScientificMethod';
import { Module3EcoHouse } from './components/modules/Module3EcoHouse';
import { Module4BusinessChallenge } from './components/modules/Module4BusinessChallenge';
import { Module5Games } from './components/modules/Module5Games';
import { BADGE_DEFINITIONS } from './data/curriculumData';
import { useDisplayPreferences } from './hooks/useDisplayPreferences';
import { useGamification } from './hooks/useGamification';
import { useTranslation } from './i18n/TranslationContext';
import { ModuleId } from './types/scitech';

const DESKTOP_TABS: { id: ModuleId; label: string }[] = [
  { id: 'knowledge', label: 'Conocimiento' },
  { id: 'method', label: 'Método' },
  { id: 'ecohouse', label: 'Casa Eco' },
  { id: 'business', label: 'Gestión' },
  { id: 'games', label: 'Juegos' },
];

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('knowledge');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langModalOpen, setLangModalOpen] = useState(false);

  const {
    language,
    t,
    isTranslating,
    translationError,
    retryTranslation,
  } = useTranslation();

  const {
    isDarkMode,
    isReadingMode,
    isLargeReadingText,
    toggleDarkMode,
    toggleReadingMode,
    toggleLargeReadingText,
  } = useDisplayPreferences();

  const {
    xp,
    completedActions,
    unlockedBadges,
    level,
    toast,
    awardAction,
    unlockBadge,
    resetProgress,
  } = useGamification();

  const canvasClasses = isReadingMode
    ? 'bg-[#FBF7EE] text-stone-900 dark:bg-[#191714] dark:text-stone-100'
    : 'bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100';

  const headerClasses = isReadingMode
    ? 'border-amber-200/80 bg-[#FAF5EB]/95 dark:border-stone-800 dark:bg-stone-900/95'
    : 'border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-900/95';

  return (
    <div className={`min-h-screen pb-24 transition-colors duration-200 md:pb-12 ${canvasClasses}`}>
      {/* Compact 3-Zone Top Header */}
      <header className={`sticky top-0 z-30 border-b backdrop-blur-md ${headerClasses}`}>
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveModule('knowledge');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
          >
            SciTech Lab
          </a>

          {/* Zone 2: Desktop Single-Line Navigation (5 links) */}
          <nav
            aria-label={t('Módulos del laboratorio')}
            className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {DESKTOP_TABS.map((tab) => {
              const isActive = activeModule === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveModule(tab.id)}
                  className={`py-1.5 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'border-emerald-600 font-semibold text-slate-900 dark:border-emerald-400 dark:text-white'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action (Gamification & Install Sheet) */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
              aria-label={t('Abrir perfil de XP e insignias')}
            >
              <Award className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span className="font-mono tabular-nums">{xp} XP</span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-emerald-400">
                {unlockedBadges.length}/{BADGE_DEFINITIONS.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main id="top" className="mx-auto max-w-6xl space-y-5 px-4 pt-4 sm:px-6">
        {/* Workspace Display & Language Toolbar */}
        <section
          aria-label={t('Preferencias visuales de lectura, tema e idioma')}
          className="flex flex-wrap items-center justify-between gap-2"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t(level.title)}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{isReadingMode ? t('Vista Lectura Confort') : t('Vista Estándar')}</span>
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLangModalOpen(true)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                language.code !== 'es'
                  ? 'border-cyan-500 bg-cyan-50 text-cyan-900 dark:border-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
              aria-label={t('Cambiar idioma de la aplicación')}
            >
              {isTranslating ? (
                <Loader2 className="h-4 w-4 animate-spin text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              ) : (
                <Globe className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              )}
              <span>{language.nativeName}</span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={isReadingMode}
              onClick={toggleReadingMode}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isReadingMode
                  ? 'border-amber-400 bg-amber-100 text-amber-950 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpenText className="h-4 w-4" aria-hidden="true" />
              <span>{isReadingMode ? t('Modo lectura: Activo') : t('Modo lectura')}</span>
            </button>

            {isReadingMode && (
              <button
                type="button"
                role="switch"
                aria-checked={isLargeReadingText}
                onClick={toggleLargeReadingText}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isLargeReadingText
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-emerald-500 dark:bg-emerald-600'
                    : 'border-amber-200 bg-[#FFFDF8] text-stone-700 hover:bg-amber-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
                }`}
                aria-label={t('Alternar tamaño de texto amplio en modo lectura')}
              >
                <Type className="h-4 w-4" aria-hidden="true" />
                <span>{isLargeReadingText ? t('Texto A+') : t('Texto A')}</span>
              </button>
            )}

            <button
              type="button"
              role="switch"
              aria-checked={isDarkMode}
              onClick={toggleDarkMode}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isDarkMode
                  ? 'border-cyan-700 bg-slate-800 text-cyan-300 hover:bg-slate-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-slate-600" aria-hidden="true" />
              )}
              <span>{isDarkMode ? t('Modo claro') : t('Modo nocturno')}</span>
            </button>
          </div>
        </section>

        {/* Live Translation Feedback / Error Banner */}
        {translationError && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-900 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
          >
            <span>{translationError}</span>
            <button
              type="button"
              onClick={retryTranslation}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-rose-700 px-3 py-1.5 font-semibold text-white hover:bg-rose-800"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('Reintentar')}</span>
            </button>
          </div>
        )}

        <InspirationalBanner isReadingMode={isReadingMode} />

        {activeModule === 'knowledge' && (
          <Module1Knowledge
            completedActions={completedActions}
            onAwardAction={awardAction}
            onUnlockBadge={unlockBadge}
            isReadingMode={isReadingMode}
          />
        )}

        {activeModule === 'method' && (
          <Module2ScientificMethod
            completedActions={completedActions}
            onAwardAction={awardAction}
            onUnlockBadge={unlockBadge}
            isReadingMode={isReadingMode}
          />
        )}

        {activeModule === 'ecohouse' && (
          <Module3EcoHouse
            onAwardAction={awardAction}
            onUnlockBadge={unlockBadge}
            isReadingMode={isReadingMode}
          />
        )}

        {activeModule === 'business' && (
          <Module4BusinessChallenge
            onAwardAction={awardAction}
            onUnlockBadge={unlockBadge}
            isReadingMode={isReadingMode}
          />
        )}

        {activeModule === 'games' && (
          <Module5Games
            completedActions={completedActions}
            onAwardAction={awardAction}
            onUnlockBadge={unlockBadge}
            isReadingMode={isReadingMode}
          />
        )}
      </main>

      {/* XP / Badge Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 z-40 max-w-xs rounded-2xl border border-emerald-200 bg-slate-900 px-4 py-3 text-white shadow-xl dark:border-emerald-700 dark:bg-slate-800 md:bottom-6"
        >
          <p className="text-xs font-semibold text-slate-100">{t(toast.message)}</p>
          {typeof toast.xpDelta === 'number' && (
            <p className="mt-0.5 font-mono text-xs font-bold tabular-nums text-emerald-400">
              +{toast.xpDelta} {t('XP Científico')}
            </p>
          )}
        </div>
      )}

      {/* Offline Connectivity Banner */}
      <OfflineIndicator />

      {/* Mobile Fixed Thumb-Zone Navigation */}
      <BottomNav
        activeModule={activeModule}
        onSelect={setActiveModule}
        isReadingMode={isReadingMode}
      />

      {/* Gamification & PWA Install Drawer */}
      <GamificationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        xp={xp}
        level={level}
        unlockedBadges={unlockedBadges}
        onReset={resetProgress}
        onSelectModule={setActiveModule}
      />

      {/* Universal Language Modal */}
      <LanguageModal
        isOpen={langModalOpen}
        onClose={() => setLangModalOpen(false)}
      />
    </div>
  );
}
