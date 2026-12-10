import React from 'react';
import { useTranslation } from '../../i18n/TranslationContext';

interface CircularGaugeProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  label: string;
  unit?: string;
  colorClass?: string;
  trackClass?: string;
  statusText?: string;
}

export const CircularGauge: React.FC<CircularGaugeProps> = ({
  value,
  max = 100,
  size = 96,
  strokeWidth = 9,
  label,
  unit = '%',
  colorClass = 'text-emerald-500',
  trackClass = 'text-slate-200 dark:text-slate-700',
  statusText,
}) => {
  const { t } = useTranslation();
  const clamped = Math.max(0, Math.min(max, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = max > 0 ? clamped / max : 0;
  const offset = circumference - ratio * circumference;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className={trackClass}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`${colorClass} transition-all duration-300 ease-out`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {Math.round(clamped)}
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{unit}</span>
          </span>
        </div>
      </div>
      <span className="mt-2 text-xs font-semibold text-slate-800 dark:text-slate-200">{t(label)}</span>
      {statusText && (
        <span className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">{t(statusText)}</span>
      )}
    </div>
  );
};
