import React from 'react';
import { Award, CheckCircle2, Compass, FlaskConical, Gamepad2, Leaf, Lock, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { BADGE_DEFINITIONS } from '../../data/curriculumData';
import { useTranslation } from '../../i18n/TranslationContext';
import { BadgeId, ModuleId } from '../../types/scitech';
import { PWAInstallButton } from './PWAInstallButton';

interface GamificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  xp: number;
  level: { title: string; nextThreshold: number; progress: number };
  unlockedBadges: BadgeId[];
  onReset: () => void;
  onSelectModule: (module: ModuleId) => void;
}

const BADGE_ICONS: Record<BadgeId, React.ReactNode> = {
  epistemic_explorer: <Compass className="h-5 w-5" />,
  method_architect: <FlaskConical className="h-5 w-5" />,
  eco_engineer: <Leaf className="h-5 w-5" />,
  ethical_strategist: <ShieldCheck className="h-5 w-5" />,
  playful_master: <Gamepad2 className="h-5 w-5" />,
};

export const GamificationDrawer: React.FC<GamificationDrawerProps> = ({
  isOpen,
  onClose,
  xp,
  level,
  unlockedBadges,
  onReset,
  onSelectModule,
}) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gamification-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-3xl border border-slate-200 bg-white pb-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" aria-hidden="true" />

        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t('Perfil Científico · Progreso Guardado')}
            </p>
            <h2 id="gamification-drawer-title" className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {t(level.title)}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label={t('Cerrar panel de insignias')}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto px-6 pt-5 space-y-6">
          <div className="rounded-2xl bg-slate-900 p-5 text-white dark:bg-slate-950 dark:border dark:border-slate-800">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-xs text-slate-300">{t('Experiencia acumulada')}</p>
                <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-emerald-400">
                  {xp} <span className="text-sm font-medium text-slate-300">{t('XP Científico')}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-300">{t('Insignias')}</p>
                <p className="mt-1 font-mono text-xl font-bold tabular-nums text-cyan-400">
                  {unlockedBadges.length} / {BADGE_DEFINITIONS.length}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>{t('Progreso de rango')}</span>
                <span className="font-mono tabular-nums">
                  {level.progress}% {t('hacia')} {level.nextThreshold} XP
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${level.progress}%` }}
                />
              </div>
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                <Award className="h-4 w-4 text-amber-500" aria-hidden="true" />
                <span>{t('Insignias de Laboratorio')}</span>
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">{t('Toca para ir al módulo')}</span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {BADGE_DEFINITIONS.map((badge) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <button
                    key={badge.id}
                    type="button"
                    onClick={() => {
                      onSelectModule(badge.module);
                      onClose();
                    }}
                    className={`flex min-h-[64px] w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-colors ${
                      isUnlocked
                        ? 'border-emerald-200 bg-emerald-50/60 hover:bg-emerald-50 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/60'
                        : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isUnlocked
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                      }`}
                    >
                      {BADGE_ICONS[badge.id]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{t(badge.title)}</span>
                        {isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {t('Obtenida')}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            {t('Bloqueada')}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t(badge.subtitle)}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{t(badge.requirement)}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <PWAInstallButton />
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t('Reiniciar progreso')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
