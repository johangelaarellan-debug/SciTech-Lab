import React from 'react';
import { BriefcaseBusiness, Compass, FlaskConical, Gamepad2, Home } from 'lucide-react';
import { useTranslation } from '../../i18n/TranslationContext';
import { ModuleId } from '../../types/scitech';

interface BottomNavProps {
  activeModule: ModuleId;
  onSelect: (module: ModuleId) => void;
  isReadingMode?: boolean;
}

const NAV_ITEMS: { id: ModuleId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'knowledge', label: 'Conocer', icon: Compass },
  { id: 'method', label: 'Método', icon: FlaskConical },
  { id: 'ecohouse', label: 'Casa Eco', icon: Home },
  { id: 'business', label: 'Gestión', icon: BriefcaseBusiness },
  { id: 'games', label: 'Juegos', icon: Gamepad2 },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeModule,
  onSelect,
  isReadingMode = false,
}) => {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('Navegación principal de módulos')}
      className={`fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-md pb-safe md:hidden ${
        isReadingMode
          ? 'border-amber-200/80 bg-[#FAF5EB]/95 dark:border-stone-800 dark:bg-stone-900/95'
          : 'border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-900/95'
      }`}
    >
      <div className="mx-auto grid h-16 max-w-xl grid-cols-5 items-center">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 px-0.5 transition-colors ${
                isActive
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} aria-hidden="true" />
              <span className={`text-[10.5px] leading-none whitespace-nowrap max-w-full truncate ${isActive ? 'font-bold' : 'font-medium'}`}>
                {t(item.label)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
