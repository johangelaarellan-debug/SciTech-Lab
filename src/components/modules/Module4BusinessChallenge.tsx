import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BriefcaseBusiness,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { BUSINESS_ROUNDS } from '../../data/curriculumData';
import { useTranslation } from '../../i18n/TranslationContext';
import { BadgeId, BusinessOption } from '../../types/scitech';
import { CircularGauge } from '../common/CircularGauge';

interface Module4BusinessChallengeProps {
  onAwardAction: (actionId: string, xp: number, label: string) => void;
  onUnlockBadge: (badgeId: BadgeId, title: string, bonusXp?: number) => void;
  isReadingMode?: boolean;
}

const INITIAL_KPIS = {
  organization: 28,
  timeSaved: 15,
  customerSatisfaction: 34,
  ethicalRisk: 20,
};

const INITIAL_BUDGET = 100;

export const Module4BusinessChallenge: React.FC<Module4BusinessChallengeProps> = ({
  onAwardAction,
  onUnlockBadge,
  isReadingMode = false,
}) => {
  const { t } = useTranslation();
  const [decisions, setDecisions] = useState<Record<string, BusinessOption>>({});
  const [activeRoundIdx, setActiveRoundIdx] = useState(0);

  const selectedCount = Object.keys(decisions).length;
  const isFinished = selectedCount === BUSINESS_ROUNDS.length;

  const currentKpis = Object.values(decisions).reduce(
    (acc, opt) => ({
      organization: Math.max(0, Math.min(100, acc.organization + opt.kpiDelta.organization)),
      timeSaved: Math.max(0, Math.min(100, acc.timeSaved + opt.kpiDelta.timeSaved)),
      customerSatisfaction: Math.max(
        0,
        Math.min(100, acc.customerSatisfaction + opt.kpiDelta.customerSatisfaction)
      ),
      ethicalRisk: Math.max(0, Math.min(100, acc.ethicalRisk + opt.kpiDelta.ethicalRisk)),
    }),
    INITIAL_KPIS
  );

  const totalSpent = Object.values(decisions).reduce((sum, opt) => sum + opt.cost, 0);
  const remainingBudget = INITIAL_BUDGET - totalSpent;
  const avgPositiveKpi = Math.round(
    (currentKpis.organization + currentKpis.timeSaved + currentKpis.customerSatisfaction) / 3
  );

  useEffect(() => {
    if (!isFinished) return;
    onAwardAction('m4_case_completed', 80, 'Reto de Gestión Empresarial completado');
    if (avgPositiveKpi >= 75 && currentKpis.ethicalRisk <= 35) {
      onUnlockBadge('ethical_strategist', 'Estratega Digital Ético', 50);
    }
  }, [isFinished, avgPositiveKpi, currentKpis.ethicalRisk, onAwardAction, onUnlockBadge]);

  const handleSelectOption = (roundId: string, option: BusinessOption) => {
    setDecisions((prev) => ({ ...prev, [roundId]: option }));
    if (activeRoundIdx < BUSINESS_ROUNDS.length - 1) {
      setActiveRoundIdx((idx) => idx + 1);
    }
  };

  const handleReset = () => {
    setDecisions({});
    setActiveRoundIdx(0);
  };

  const currentRound = BUSINESS_ROUNDS[activeRoundIdx];
  const currentRoundChoice = decisions[currentRound.id];

  const cardSurface = isReadingMode
    ? 'border-amber-200/80 bg-[#FFFDF8] dark:border-stone-800 dark:bg-stone-900'
    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900';

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
            {t('Módulo 4 · Caso Práctico Gamificado')}
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
            {t('Reto Gestión Empresarial y Tecnología')}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {t('Presupuesto Tech')}: ${remainingBudget}k / ${INITIAL_BUDGET}k
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t('Reiniciar')}</span>
          </button>
        </div>
      </header>

      <section
        aria-label={t('Tablero de indicadores KPI empresariales')}
        className={`rounded-2xl border p-5 shadow-sm ${cardSurface}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BriefcaseBusiness className="h-5 w-5 text-slate-800 dark:text-slate-200" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {t('Distribuidora Andina S.A.S. · Panel KPI en Vivo')}
            </h2>
          </div>
          <span className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-400">
            {t('Decisiones')}: {selectedCount}/{BUSINESS_ROUNDS.length}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <CircularGauge
            value={currentKpis.organization}
            size={84}
            strokeWidth={8}
            label="Organización"
            colorClass="text-cyan-600"
            statusText={currentKpis.organization >= 75 ? '● ÓPTIMO' : '▲ EN MEJORA'}
          />
          <CircularGauge
            value={currentKpis.timeSaved}
            size={84}
            strokeWidth={8}
            label="Tiempo Ahorrado"
            colorClass="text-emerald-600"
            statusText={currentKpis.timeSaved >= 65 ? '● ÁGIL' : '▲ LENTO'}
          />
          <CircularGauge
            value={currentKpis.customerSatisfaction}
            size={84}
            strokeWidth={8}
            label="Satisfacción Cliente"
            colorClass="text-amber-500"
            statusText={currentKpis.customerSatisfaction >= 75 ? '● LEALTAD' : '▲ FRICCIÓN'}
          />
          <CircularGauge
            value={currentKpis.ethicalRisk}
            size={84}
            strokeWidth={8}
            label="Riesgo Ético"
            colorClass={currentKpis.ethicalRisk > 40 ? 'text-rose-600' : 'text-slate-500 dark:text-slate-400'}
            statusText={currentKpis.ethicalRisk > 40 ? '▲ RIESGO ALTO' : '● CONTROLADO'}
          />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section
          aria-label={t('Rondas de decisión tecnológica empresarial')}
          className={`lg:col-span-8 rounded-2xl border p-5 shadow-sm sm:p-6 ${cardSurface}`}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BUSINESS_ROUNDS.map((round, idx) => {
              const decided = !!decisions[round.id];
              const isCurrent = idx === activeRoundIdx;
              return (
                <button
                  key={round.id}
                  type="button"
                  onClick={() => setActiveRoundIdx(idx)}
                  className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-emerald-500 dark:bg-emerald-600'
                      : decided
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="block font-mono text-[10px] opacity-75">
                    {t('Ronda')} {idx + 1} {decided ? '✓' : ''}
                  </span>
                  <span className="block truncate">{t(round.area.split(' ')[0])}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white dark:border dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-semibold text-amber-400">
              {t('Área crítica')} · {t(currentRound.area)}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
              {t(currentRound.crisisSymptom)}
            </p>
            <h3 className="mt-3 font-display text-lg font-bold text-white">
              {t(currentRound.prompt)}
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            {currentRound.options.map((opt) => {
              const isPicked = currentRoundChoice?.id === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(currentRound.id, opt)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                    isPicked
                      ? opt.isBalanced
                        ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                        : 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/40'
                      : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                        {t(opt.techCategory)}
                      </p>
                      <h4 className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                        {t(opt.title)}
                      </h4>
                    </div>
                    <span className="font-mono text-xs font-bold tabular-nums text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      {t('Costo')}: ${opt.cost}k
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {t(opt.description)}
                  </p>

                  {isPicked && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-slate-700 dark:bg-slate-900">
                      {opt.isBalanced ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      )}
                      <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                        <strong>{t('Impacto:')}</strong> {t(opt.consequence)}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <aside className="lg:col-span-4 space-y-4">
          <div className={`rounded-2xl border p-5 shadow-sm ${cardSurface}`}>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              <TrendingUp className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t('Informe Ejecutivo')}</span>
            </h2>

            {isFinished ? (
              <div className="mt-4 space-y-4">
                <div
                  className={`rounded-xl p-4 text-xs leading-relaxed ${
                    avgPositiveKpi >= 75 && currentKpis.ethicalRisk <= 35
                      ? 'bg-emerald-900 text-emerald-50'
                      : 'border border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                  }`}
                >
                  <p className="font-bold">
                    {avgPositiveKpi >= 75 && currentKpis.ethicalRisk <= 35
                      ? t('● TRANSFORMACIÓN ÉTICA EXITOSA')
                      : t('▲ TRANSFORMACIÓN CON RIESGOS')}
                  </p>
                  <p className="mt-1">
                    {avgPositiveKpi >= 75 && currentKpis.ethicalRisk <= 35
                      ? t('Combinaste tecnologías duras (ERP/CRM/BI) con tecnologías blandas (capacitación y comunicación) manteniendo la privacidad y autonomía.')
                      : t('Algunas elecciones elevaron la dependencia tecnológica, redujeron la confianza del cliente o vulneraron la privacidad. Intenta equilibrar eficiencia y ética.')}
                  </p>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                    <span>{t('Promedio KPIs positivos')}</span>
                    <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {avgPositiveKpi}% ({t('antes')}: 26%)
                    </span>
                  </div>
                  <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                    <span>{t('Riesgo ético y dependencia')}</span>
                    <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {currentKpis.ethicalRisk}%
                    </span>
                  </div>
                  <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                    <span>{t('Saldo de presupuesto')}</span>
                    <span
                      className={`font-mono font-bold tabular-nums ${
                        remainingBudget < 0
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      ${remainingBudget}k
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {t('Completa las 4 rondas de decisión para generar el diagnóstico comparativo entre tecnologías duras, blandas y riesgos éticos.')}
              </p>
            )}
          </div>

          <div className={`rounded-2xl border p-5 ${isReadingMode ? 'border-amber-200/80 bg-[#F7F0E2] dark:border-stone-800 dark:bg-stone-900' : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900'}`}>
            <h3 className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
              <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>{t('Claves del Gestor Tecnológico')}</span>
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <li>
                <strong>{t('Tecnología Dura:')}</strong> {t('Software ERP, CRM, lectores de código, tableros BI.')}
              </li>
              <li>
                <strong>{t('Tecnología Blanda:')}</strong> {t('Capacitación, flujos de comunicación, cultura de datos.')}
              </li>
              <li>
                <strong>{t('Riesgos a evitar:')}</strong> {t('Dependencia de proveedor único, vigilancia invasiva y brechas de privacidad.')}
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};
