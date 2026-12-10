import React, { useEffect, useState } from 'react';
import { motion, PanInfo } from 'motion/react';
import {
  ArrowLeftRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  Lightbulb,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import {
  KNOWLEDGE_CARDS,
  RESEARCH_COMPARISON,
  SOCIETY_COMPARISON,
  TIMELINE_ERAS,
} from '../../data/curriculumData';
import { useTranslation } from '../../i18n/TranslationContext';
import { BadgeId } from '../../types/scitech';

interface Module1KnowledgeProps {
  completedActions: string[];
  onAwardAction: (actionId: string, xp: number, label: string) => void;
  onUnlockBadge: (badgeId: BadgeId, title: string, bonusXp?: number) => void;
  isReadingMode?: boolean;
}

const ACCENT_STYLES: Record<
  'amber' | 'slate' | 'cyan' | 'emerald',
  { bar: string; heading: string; activeTab: string }
> = {
  amber: {
    bar: 'bg-amber-500',
    heading: 'text-amber-700 dark:text-amber-400',
    activeTab: 'bg-amber-500 text-white',
  },
  slate: {
    bar: 'bg-slate-700 dark:bg-slate-400',
    heading: 'text-slate-700 dark:text-slate-300',
    activeTab: 'bg-slate-800 text-white dark:bg-slate-700',
  },
  cyan: {
    bar: 'bg-cyan-600',
    heading: 'text-cyan-700 dark:text-cyan-400',
    activeTab: 'bg-cyan-600 text-white',
  },
  emerald: {
    bar: 'bg-emerald-600',
    heading: 'text-emerald-700 dark:text-emerald-400',
    activeTab: 'bg-emerald-600 text-white',
  },
};

export const Module1Knowledge: React.FC<Module1KnowledgeProps> = ({
  completedActions,
  onAwardAction,
  onUnlockBadge,
  isReadingMode = false,
}) => {
  const { t } = useTranslation();
  const [cardIndex, setCardIndex] = useState(0);
  const [isCardExpanded, setIsCardExpanded] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [eraIndex, setEraIndex] = useState(0);
  const [visitedEras, setVisitedEras] = useState<string[]>([TIMELINE_ERAS[0].id]);
  const [comparisonMode, setComparisonMode] = useState<'research' | 'society'>('research');
  const [isInfographicOpen, setIsInfographicOpen] = useState(false);
  const [infographicError, setInfographicError] = useState(false);

  const currentCard = KNOWLEDGE_CARDS[cardIndex];
  const currentEra = TIMELINE_ERAS[eraIndex];
  const currentAnswerId = selectedAnswers[currentCard.id];
  const selectedOption = currentCard.quiz.options.find((opt) => opt.id === currentAnswerId);

  const quizzesSolvedCount = KNOWLEDGE_CARDS.filter((c) =>
    completedActions.includes(`m1_quiz_${c.id}`)
  ).length;

  useEffect(() => {
    const allQuizzesDone = KNOWLEDGE_CARDS.every((c) =>
      completedActions.includes(`m1_quiz_${c.id}`)
    );
    const timelineDone = completedActions.includes('m1_timeline_explored');
    const comparatorDone = completedActions.includes('m1_comparator_used');

    if (allQuizzesDone && timelineDone && comparatorDone) {
      onUnlockBadge('epistemic_explorer', 'Explorador Epistémico', 45);
    }
  }, [completedActions, onUnlockBadge]);

  const handleCardStep = (delta: number) => {
    setCardIndex((prev) => (prev + delta + KNOWLEDGE_CARDS.length) % KNOWLEDGE_CARDS.length);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -60) {
      handleCardStep(1);
    } else if (info.offset.x > 60) {
      handleCardStep(-1);
    }
  };

  const handleSelectQuizOption = (optionId: string, isCorrect: boolean) => {
    setSelectedAnswers((prev) => ({ ...prev, [currentCard.id]: optionId }));
    if (isCorrect) {
      onAwardAction(
        `m1_quiz_${currentCard.id}`,
        25,
        `Mini-quiz superado: ${currentCard.title}`
      );
    }
  };

  const handleSelectEra = (idx: number) => {
    setEraIndex(idx);
    const eraId = TIMELINE_ERAS[idx].id;
    setVisitedEras((prev) => {
      const next = prev.includes(eraId) ? prev : [...prev, eraId];
      if (next.length >= 3) {
        onAwardAction('m1_timeline_explored', 20, 'Línea de tiempo científica explorada');
      }
      return next;
    });
  };

  const handleToggleComparison = (mode: 'research' | 'society') => {
    setComparisonMode(mode);
    onAwardAction('m1_comparator_used', 20, 'Comparador dinámico analizado');
  };

  const comparisonRows =
    comparisonMode === 'research' ? RESEARCH_COMPARISON : SOCIETY_COMPARISON;

  const cardSurface = isReadingMode
    ? 'border-amber-200/80 bg-[#FFFDF8] dark:border-stone-800 dark:bg-stone-900'
    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900';

  const innerSurface = isReadingMode
    ? 'border-amber-200/70 bg-[#F7F0E2] dark:border-stone-700 dark:bg-stone-800/70'
    : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60';

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
            {t('Módulo 1 · Teoría Interactiva')}
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
            {t('Explorador del Conocimiento y la Ciencia')}
          </h1>
        </div>
        <p className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-400">
          {t('Quizzes completados')}: {quizzesSolvedCount}/{KNOWLEDGE_CARDS.length}
        </p>
      </header>

      {/* Infografía Integrada: Tríada del Progreso */}
      <section
        aria-label={t('Infografía Tríada del Progreso: Ciencia, Investigación y Tecnología')}
        className={`rounded-2xl border p-4 shadow-sm sm:p-6 ${cardSurface}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {t('Tríada del Progreso: Ciencia, Investigación y Tecnología')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('Mapa visual de retroalimentación bilateral y fuentes documentales (SciELO · UTEC · Apropsena)')}
            </p>
          </div>
          {!infographicError && (
            <button
              type="button"
              onClick={() => setIsInfographicOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              <ZoomIn className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              <span>{t('Ampliar infografía')}</span>
            </button>
          )}
        </div>

        {infographicError ? (
          <div className={`rounded-xl border p-6 text-center text-xs text-slate-600 dark:text-slate-300 ${innerSurface}`}>
            {t('Infografía: Tríada del Progreso — Ciencia (comprensión), Investigación (método) y Tecnología (aplicación práctica).')}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsInfographicOpen(true)}
            className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700"
            aria-label={t('Abrir infografía Tríada del Progreso en tamaño completo')}
          >
            <img
              src="/assets/aistudio/Tr_ada_del_progreso_49b506ed.png"
              alt={t('Infografía Tríada del Progreso: Ciencia, Investigación y Tecnología, con retroalimentación bilateral y resumen de fuentes documentales')}
              referrerPolicy="no-referrer"
              onError={() => setInfographicError(true)}
              className="h-auto w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
            />
          </button>
        )}

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className={`rounded-xl border p-3.5 ${innerSurface}`}>
            <p className="text-xs font-bold text-cyan-700 dark:text-cyan-400">
              {t('Ciencia · Comprensión del universo')}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t('Conocimientos objetivos y estructurados para explicar fenómenos naturales.')}
            </p>
          </div>
          <div className={`rounded-xl border p-3.5 ${innerSurface}`}>
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              {t('Investigación · Método y proceso')}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t('Actividad sistemática que conecta el saber puro con aplicaciones prácticas.')}
            </p>
          </div>
          <div className={`rounded-xl border p-3.5 ${innerSurface}`}>
            <p className="text-xs font-bold text-amber-700 dark:text-amber-400">
              {t('Tecnología · Aplicación e innovación')}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t('Herramientas y procedimientos para resolver problemas y transformar la realidad.')}
            </p>
          </div>
        </div>
      </section>

      {isInfographicOpen && !infographicError && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t('Vista ampliada de la infografía Tríada del Progreso')}
          onClick={() => setIsInfographicOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl border border-slate-700 bg-white p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsInfographicOpen(false)}
              className="sticky top-2 float-right z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-slate-900/90 text-white shadow-md hover:bg-slate-900"
              aria-label={t('Cerrar vista ampliada')}
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src="/assets/aistudio/Tr_ada_del_progreso_49b506ed.png"
              alt={t('Infografía Tríada del Progreso: Ciencia, Investigación y Tecnología en alta resolución')}
              referrerPolicy="no-referrer"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Swipeable 4 Forms of Knowledge */}
        <section
          aria-label={t('Tarjetas deslizables de las 4 formas de conocimiento')}
          className={`lg:col-span-7 rounded-2xl border p-5 shadow-sm sm:p-6 ${cardSurface}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {t('4 Formas de Conocimiento')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('Desliza la tarjeta horizontalmente o usa las flechas · Toca para ver ejemplos y quiz')}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleCardStep(-1)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label={t('Tarjeta anterior')}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => handleCardStep(1)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label={t('Siguiente tarjeta')}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            {KNOWLEDGE_CARDS.map((card, idx) => {
              const isCurrent = idx === cardIndex;
              const solved = completedActions.includes(`m1_quiz_${card.id}`);
              const shortLabel = card.title.replace('Conocimiento ', '');
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setCardIndex(idx)}
                  className={`min-h-[44px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors truncate ${
                    isCurrent
                      ? ACCENT_STYLES[card.accent].activeTab
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {t(shortLabel)}
                  {solved ? ' ✓' : ''}
                </button>
              );
            })}
          </div>

          <div className="mt-4 overflow-hidden">
            <motion.article
              key={currentCard.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className={`cursor-grab active:cursor-grabbing rounded-2xl border p-5 ${innerSurface}`}
            >
              <div className={`h-1.5 w-16 rounded-full ${ACCENT_STYLES[currentCard.accent].bar}`} />

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className={`text-xs font-semibold ${ACCENT_STYLES[currentCard.accent].heading}`}>
                    {t(currentCard.tagline)} · {t('Tarjeta')} {cardIndex + 1}/{KNOWLEDGE_CARDS.length}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                    {t(currentCard.title)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCardExpanded((prev) => !prev)}
                  className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  {isCardExpanded ? t('Ocultar detalle') : t('Ver ejemplos y quiz')}
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {t(currentCard.summary)}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {currentCard.characteristics.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" aria-hidden="true" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>

              {isCardExpanded && (
                <div className="mt-5 space-y-5 border-t border-slate-200 pt-5 dark:border-slate-700">
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                      <Lightbulb className="h-4 w-4 text-amber-500" aria-hidden="true" />
                      <span>{t('Ejemplos de la vida real')}</span>
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                      {currentCard.realExamples.map((example) => (
                        <li
                          key={example}
                          className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-900"
                        >
                          {t(example)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                        <HelpCircle className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                        <span>{t('Mini-Quiz de Clasificación (+25 XP)')}</span>
                      </h4>
                      {completedActions.includes(`m1_quiz_${currentCard.id}`) && (
                        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          {t('Completado')}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {t(currentCard.quiz.question)}
                    </p>
                    <div className="mt-3 space-y-2">
                      {currentCard.quiz.options.map((option) => {
                        const isPicked = currentAnswerId === option.id;
                        let style =
                          'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';
                        if (isPicked) {
                          style = option.isCorrect
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                            : 'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100';
                        }
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => handleSelectQuizOption(option.id, option.isCorrect)}
                            className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${style}`}
                          >
                            <span>{t(option.text)}</span>
                            {isPicked &&
                              (option.isCorrect ? (
                                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                              ) : (
                                <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                              ))}
                          </button>
                        );
                      })}
                    </div>

                    {selectedOption && (
                      <p
                        role="status"
                        className={`mt-3 text-xs font-medium leading-relaxed ${
                          selectedOption.isCorrect
                            ? 'text-emerald-800 dark:text-emerald-300'
                            : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        {selectedOption.isCorrect ? t('Correcto: ') : t('Revisa este punto: ')}
                        {t(selectedOption.feedback)}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </motion.article>
          </div>
        </section>

        {/* Interactive Historical Timeline */}
        <section
          aria-label={t('Línea de tiempo histórica de ciencia y tecnología')}
          className={`lg:col-span-5 rounded-2xl border p-5 shadow-sm sm:p-6 flex flex-col justify-between ${cardSurface}`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {t('Línea de Tiempo Científica')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('Explora al menos 3 hitos históricos (+20 XP)')}
                </p>
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-400">
                {visitedEras.length}/{TIMELINE_ERAS.length}
              </span>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {TIMELINE_ERAS.map((era, idx) => {
                const isSelected = idx === eraIndex;
                const isVisited = visitedEras.includes(era.id);
                return (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => handleSelectEra(idx)}
                    className={`min-h-[44px] shrink-0 rounded-xl border px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-emerald-500 dark:bg-emerald-600'
                        : isVisited
                        ? 'border-emerald-200 bg-emerald-50/60 text-slate-800 hover:bg-emerald-50 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-slate-200 dark:hover:bg-emerald-950/50'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="block font-mono text-[11px] font-semibold tabular-nums opacity-80">
                      {t(era.period)}
                    </span>
                    <span className="block text-xs font-bold whitespace-nowrap">
                      {t(era.title.split(':')[0])}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl bg-slate-900 p-5 text-white dark:border dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-400">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">{t(currentEra.period)}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{t(currentEra.keyFigures)}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-white">
                {t(currentEra.title)}
              </h3>

              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-xl bg-slate-800/80 p-3">
                  <p className="text-[11px] font-semibold text-cyan-300">{t('Ciencia (Comprender)')}</p>
                  <p className="mt-0.5 leading-relaxed text-slate-200">{t(currentEra.scienceFocus)}</p>
                </div>
                <div className="rounded-xl bg-slate-800/80 p-3">
                  <p className="text-[11px] font-semibold text-emerald-300">{t('Investigación (Validar)')}</p>
                  <p className="mt-0.5 leading-relaxed text-slate-200">{t(currentEra.researchFocus)}</p>
                </div>
                <div className="rounded-xl bg-slate-800/80 p-3">
                  <p className="text-[11px] font-semibold text-amber-300">{t('Tecnología (Transformar)')}</p>
                  <p className="mt-0.5 leading-relaxed text-slate-200">{t(currentEra.techOutput)}</p>
                </div>
              </div>

              <p className="mt-4 border-t border-slate-800 pt-3 text-xs leading-relaxed text-slate-300">
                <strong className="text-white">{t('Impacto histórico:')}</strong> {t(currentEra.impactSummary)}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <button
              type="button"
              onClick={() => handleSelectEra((eraIndex - 1 + TIMELINE_ERAS.length) % TIMELINE_ERAS.length)}
              className="min-h-[44px] rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {t('Época anterior')}
            </button>
            <button
              type="button"
              onClick={() => handleSelectEra((eraIndex + 1) % TIMELINE_ERAS.length)}
              className="min-h-[44px] rounded-xl bg-slate-900 px-3.5 py-2 font-semibold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
            >
              {t('Siguiente época')}
            </button>
          </div>
        </section>
      </div>

      {/* Dynamic Comparator */}
      <section
        aria-label={t('Comparador dinámico de investigación y sociedad')}
        className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${cardSurface}`}
      >
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              <ArrowLeftRight className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{t('Comparador Dinámico')}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('Alterna entre investigación cotidiana vs. científica y evolución social (+20 XP)')}
            </p>
          </div>

          <div
            role="group"
            aria-label={t('Modo de comparación')}
            className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 sm:w-auto"
          >
            <button
              type="button"
              onClick={() => handleToggleComparison('research')}
              className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                comparisonMode === 'research'
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-emerald-600'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {t('Vulgar vs. Científica')}
            </button>
            <button
              type="button"
              onClick={() => handleToggleComparison('society')}
              className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                comparisonMode === 'society'
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-emerald-600'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {t('Sociedad Antigua vs. Moderna')}
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {comparisonRows.map((row) => (
            <div
              key={row.criterion}
              className={`rounded-2xl border p-4 ${innerSurface}`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                <BookOpen className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span>{t('Criterio')}: {t(row.criterion)}</span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
                  <p className="text-xs font-bold text-amber-700 dark:text-amber-400">{t(row.leftTitle)}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {t(row.leftDetail)}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-white p-3.5 dark:border-emerald-800/60 dark:bg-slate-900">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{t(row.rightTitle)}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {t(row.rightDetail)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
