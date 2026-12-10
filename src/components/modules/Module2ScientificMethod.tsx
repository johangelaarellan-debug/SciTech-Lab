import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Eye,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { ETHICS_CRITERIA, PROJECT_SCENARIOS } from '../../data/curriculumData';
import { useTranslation } from '../../i18n/TranslationContext';
import { BadgeId, ResearchTypeId } from '../../types/scitech';
import { CircularGauge } from '../common/CircularGauge';

interface Module2ScientificMethodProps {
  completedActions: string[];
  onAwardAction: (actionId: string, xp: number, label: string) => void;
  onUnlockBadge: (badgeId: BadgeId, title: string, bonusXp?: number) => void;
  isReadingMode?: boolean;
}

const STAGE_TITLES = [
  '1. Observación y Problema',
  '2. Objetivos',
  '3. Hipótesis',
  '4. Tipo de Investigación',
  '5. Recolección y Análisis',
  '6. Conclusiones',
];

export const Module2ScientificMethod: React.FC<Module2ScientificMethodProps> = ({
  completedActions,
  onAwardAction,
  onUnlockBadge,
  isReadingMode = false,
}) => {
  const { t } = useTranslation();
  const [scenarioId, setScenarioId] = useState(PROJECT_SCENARIOS[0].id);
  const [stage, setStage] = useState(0);
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null);
  const [selectedObjectiveId, setSelectedObjectiveId] = useState<string | null>(null);
  const [selectedHypothesisId, setSelectedHypothesisId] = useState<string | null>(null);
  const [researchType, setResearchType] = useState<ResearchTypeId>('mixta');
  const [dataCollected, setDataCollected] = useState(false);
  const [selectedConclusionId, setSelectedConclusionId] = useState<string | null>(null);

  const [checkedEthics, setCheckedEthics] = useState<Record<string, boolean>>({
    planificada: false,
    objetiva: false,
    original: false,
    sistematica: false,
    verificable: false,
    etica: false,
  });

  const scenario =
    PROJECT_SCENARIOS.find((item) => item.id === scenarioId) ?? PROJECT_SCENARIOS[0];

  const problemChoice = scenario.problemOptions.find((o) => o.id === selectedProblemId);
  const objectiveChoice = scenario.objectiveOptions.find((o) => o.id === selectedObjectiveId);
  const hypothesisChoice = scenario.hypothesisOptions.find((o) => o.id === selectedHypothesisId);
  const conclusionChoice = scenario.conclusionOptions.find((o) => o.id === selectedConclusionId);
  const activeResearchData = scenario.researchTypes[researchType];

  const ethicsScore = Math.round(
    (Object.values(checkedEthics).filter(Boolean).length / ETHICS_CRITERIA.length) * 100
  );

  useEffect(() => {
    if (ethicsScore === 100) {
      onAwardAction('m2_ethics_verified', 40, 'Checklist de ética y rigor validado al 100%');
    }
  }, [ethicsScore, onAwardAction]);

  useEffect(() => {
    if (
      completedActions.includes('m2_project_completed') &&
      completedActions.includes('m2_ethics_verified')
    ) {
      onUnlockBadge('method_architect', 'Arquitecto del Método', 50);
    }
  }, [completedActions, onUnlockBadge]);

  const handleSelectScenario = (newId: string) => {
    setScenarioId(newId);
    setStage(0);
    setSelectedProblemId(null);
    setSelectedObjectiveId(null);
    setSelectedHypothesisId(null);
    setDataCollected(false);
    setSelectedConclusionId(null);
  };

  const handleSelectConclusion = (id: string, isValid: boolean) => {
    setSelectedConclusionId(id);
    if (isValid) {
      onAwardAction('m2_project_completed', 60, 'Proyecto científico de 6 etapas completado');
    }
  };

  const toggleEthic = (id: string) => {
    setCheckedEthics((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const canAdvance = (): boolean => {
    if (stage === 0) return !!problemChoice?.isWellDefined;
    if (stage === 1) return !!objectiveChoice?.isMeasurable;
    if (stage === 2) return !!hypothesisChoice?.isTestable;
    if (stage === 3) return true;
    if (stage === 4) return dataCollected;
    return false;
  };

  const cardSurface = isReadingMode
    ? 'border-amber-200/80 bg-[#FFFDF8] dark:border-stone-800 dark:bg-stone-900'
    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900';

  const stageSurface = isReadingMode
    ? 'border-amber-200/70 bg-[#F7F0E2] dark:border-stone-700 dark:bg-stone-800/70'
    : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/50';

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {t('Módulo 2 · Simulador Metodológico')}
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
            {t('Método Científico y Tipos de Investigación')}
          </h1>
        </div>
        <p className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-400">
          {t('Etapa')} {stage + 1}/6 · {t('Rigor ético')}: {ethicsScore}%
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section
          aria-label={t('Constructor interactivo de proyectos científicos')}
          className={`lg:col-span-7 rounded-2xl border p-5 shadow-sm sm:p-6 ${cardSurface}`}
        >
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {t('Constructor de Proyectos')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('Elige un problema real y supera las 6 etapas del método (+60 XP)')}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {PROJECT_SCENARIOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(item.id)}
                  className={`min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    scenario.id === item.id
                      ? 'bg-slate-900 text-white shadow-sm dark:bg-emerald-600'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.id === 'ventas_tienda' ? t('Caída de ventas') : t('Desperdicio de agua')}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>{t(STAGE_TITLES[stage])}</span>
              <span className="font-mono tabular-nums">{Math.round(((stage + 1) / 6) * 100)}%</span>
            </div>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {STAGE_TITLES.map((title, idx) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => {
                    if (idx <= stage) setStage(idx);
                  }}
                  aria-label={t(title)}
                  className={`h-2.5 rounded-full transition-colors ${
                    idx < stage
                      ? 'bg-emerald-500 cursor-pointer'
                      : idx === stage
                      ? 'bg-cyan-600'
                      : 'bg-slate-200 dark:bg-slate-700 cursor-not-allowed'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className={`mt-5 rounded-2xl border p-4 sm:p-5 ${stageSurface}`}>
            {stage === 0 && (
              <div className="space-y-4">
                <div className="rounded-xl bg-slate-900 p-4 text-white dark:bg-slate-950 dark:border dark:border-slate-800">
                  <p className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>{t('Contexto observado')} · {t(scenario.title)}</span>
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{t(scenario.context)}</p>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                    {scenario.observationClues.map((clue) => (
                      <li key={clue} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                        <span>{t(clue)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {t('Selecciona el planteamiento del problema mejor definido:')}
                  </h3>
                  <div className="mt-2.5 space-y-2">
                    {scenario.problemOptions.map((opt) => {
                      const picked = selectedProblemId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedProblemId(opt.id)}
                          className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${
                            picked
                              ? opt.isWellDefined
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                                : 'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                              : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span>{t(opt.label)}</span>
                          {picked &&
                            (opt.isWellDefined ? (
                              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            ) : (
                              <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                            ))}
                        </button>
                      );
                    })}
                  </div>
                  {problemChoice && (
                    <p
                      className={`mt-3 text-xs font-medium ${
                        problemChoice.isWellDefined
                          ? 'text-emerald-800 dark:text-emerald-300'
                          : 'text-rose-800 dark:text-rose-300'
                      }`}
                    >
                      {t(problemChoice.feedback)}
                    </p>
                  )}
                </div>
              </div>
            )}

            {stage === 1 && (
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{t('Define un objetivo de investigación medible')}</span>
                </h3>
                <div className="space-y-2">
                  {scenario.objectiveOptions.map((opt) => {
                    const picked = selectedObjectiveId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedObjectiveId(opt.id)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${
                          picked
                            ? opt.isMeasurable
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                              : 'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                            : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span>{t(opt.label)}</span>
                        {picked &&
                          (opt.isMeasurable ? (
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                          ))}
                      </button>
                    );
                  })}
                </div>
                {objectiveChoice && (
                  <p
                    className={`text-xs font-medium ${
                      objectiveChoice.isMeasurable
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {t(objectiveChoice.feedback)}
                  </p>
                )}
              </div>
            )}

            {stage === 2 && (
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <FlaskConical className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                  <span>{t('Formula una hipótesis comprobable (causa y efecto)')}</span>
                </h3>
                <div className="space-y-2">
                  {scenario.hypothesisOptions.map((opt) => {
                    const picked = selectedHypothesisId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedHypothesisId(opt.id)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${
                          picked
                            ? opt.isTestable
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                              : 'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                            : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span>{t(opt.label)}</span>
                        {picked &&
                          (opt.isTestable ? (
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                          ))}
                      </button>
                    );
                  })}
                </div>
                {hypothesisChoice && (
                  <p
                    className={`text-xs font-medium ${
                      hypothesisChoice.isTestable
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {t(hypothesisChoice.feedback)}
                  </p>
                )}
              </div>
            )}

            {stage === 3 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t('Selecciona el enfoque o Tipo de Investigación')}
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(['cualitativa', 'cuantitativa', 'mixta'] as ResearchTypeId[]).map((typeId) => {
                    const info = scenario.researchTypes[typeId];
                    const active = researchType === typeId;
                    return (
                      <button
                        key={typeId}
                        type="button"
                        onClick={() => {
                          setResearchType(typeId);
                          setDataCollected(false);
                        }}
                        className={`min-h-[44px] rounded-xl border p-3.5 text-left transition-colors ${
                          active
                            ? 'border-slate-900 bg-slate-900 text-white dark:border-emerald-500 dark:bg-emerald-600'
                            : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <p className="text-xs font-bold capitalize">{t(typeId)}</p>
                        <p
                          className={`mt-1 text-xs leading-relaxed ${
                            active ? 'text-slate-200' : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {t(info.method)}
                        </p>
                      </button>
                    );
                  })}
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  <strong>{t('Enfoque elegido')} ({t(activeResearchData.name)}):</strong>{' '}
                  {t(activeResearchData.method)}
                </div>
              </div>
            )}

            {stage === 4 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                      <BarChart3 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>{t('Recolección y Análisis de Datos')} ({t(activeResearchData.name)})</span>
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{t(activeResearchData.method)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDataCollected(true)}
                    className="min-h-[44px] rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap"
                  >
                    {dataCollected ? `${t('Datos analizados')} ✓` : t('Recolectar datos')}
                  </button>
                </div>

                {dataCollected ? (
                  <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                    {activeResearchData.sampleData.map((row) => {
                      const maxVal = Math.max(...activeResearchData.sampleData.map((d) => d.value));
                      const pct = Math.round((row.value / maxVal) * 100);
                      return (
                        <div key={row.label}>
                          <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                            <span>{t(row.label)}</span>
                            <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                              {row.value} {t(activeResearchData.unit)}
                            </span>
                          </div>
                          <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                    <p className="border-t border-slate-100 pt-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
                      <strong>{t('Hallazgo clave:')}</strong> {t(activeResearchData.insight)}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                    {t('Presiona “Recolectar datos” para procesar la muestra y visualizar el gráfico de resultados.')}
                  </div>
                )}
              </div>
            )}

            {stage === 5 && (
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  <span>{t('Conclusión y Validación de Hipótesis')}</span>
                </h3>
                <div className="space-y-2">
                  {scenario.conclusionOptions.map((opt) => {
                    const picked = selectedConclusionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectConclusion(opt.id, opt.isValid)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${
                          picked
                            ? opt.isValid
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                              : 'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                            : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span>{t(opt.label)}</span>
                        {picked &&
                          (opt.isValid ? (
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                          ))}
                      </button>
                    );
                  })}
                </div>

                {conclusionChoice && (
                  <div
                    className={`rounded-xl p-4 text-xs leading-relaxed ${
                      conclusionChoice.isValid
                        ? 'bg-emerald-900 text-emerald-50'
                        : 'border border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
                    }`}
                  >
                    <p className="font-bold">
                      {conclusionChoice.isValid ? t('● PROYECTO VALIDADO (+60 XP)') : t('▲ CONCLUSIÓN INVÁLIDA')}
                    </p>
                    <p className="mt-1">{t(conclusionChoice.feedback)}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={stage === 0}
              onClick={() => setStage((s) => Math.max(0, s - 1))}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t('Anterior')}</span>
            </button>

            {stage < 5 ? (
              <button
                type="button"
                disabled={!canAdvance()}
                onClick={() => setStage((s) => Math.min(5, s + 1))}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:bg-slate-300 disabled:text-slate-600 dark:bg-emerald-600 dark:hover:bg-emerald-700 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
              >
                <span>{t('Siguiente etapa')}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSelectScenario(scenario.id)}
                className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {t('Reiniciar asistente')}
              </button>
            )}
          </div>
        </section>

        <section
          aria-label={t('Checklist de ética y rigor científico')}
          className={`lg:col-span-5 rounded-2xl border p-5 shadow-sm sm:p-6 ${cardSurface}`}
        >
          <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>{t('Checklist de Ética y Rigor')}</span>
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {t('Verifica los 6 pilares antes de publicar resultados (+40 XP)')}
              </p>
            </div>
            <CircularGauge
              value={ethicsScore}
              size={84}
              strokeWidth={8}
              label="Rigor"
              colorClass={ethicsScore === 100 ? 'text-emerald-600' : ethicsScore >= 50 ? 'text-cyan-600' : 'text-amber-500'}
              statusText={ethicsScore === 100 ? '● VALIDADO' : ethicsScore >= 50 ? '▲ PARCIAL' : '● PENDIENTE'}
            />
          </div>

          <div className="mt-4 space-y-2.5">
            {ETHICS_CRITERIA.map((item) => {
              const checked = !!checkedEthics[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  onClick={() => toggleEthic(item.id)}
                  className={`flex min-h-[56px] w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    checked
                      ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/40'
                      : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      checked
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                    }`}
                  >
                    {checked && <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{t(item.title)}</span>
                      <span
                        className={`text-[11px] font-semibold ${
                          checked ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {checked ? t('Verificado') : t('Pendiente')}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {t(item.description)}
                    </p>
                    {!checked && (
                      <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-400">
                        {t('Riesgo si falta:')} {t(item.riskIfMissing)}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
