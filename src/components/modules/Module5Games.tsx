import React, { useEffect, useMemo, useState } from 'react';
import {
  Brain,
  CheckCircle2,
  Gamepad2,
  Grid3X3,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  BLITZ_CATEGORY_LABELS,
  BLITZ_QUESTIONS,
  MEMORY_PAIRS,
  WORD_SEARCH_GRID,
  WORD_SEARCH_WORDS,
} from '../../data/gamesData';
import { useTranslation } from '../../i18n/TranslationContext';
import { BadgeId, BlitzCategory } from '../../types/scitech';

interface Module5GamesProps {
  completedActions: string[];
  onAwardAction: (actionId: string, xp: number, label: string) => void;
  onUnlockBadge: (badgeId: BadgeId, title: string, bonusXp?: number) => void;
  isReadingMode?: boolean;
}

type ActiveGameTab = 'blitz' | 'wordsearch' | 'memory';
type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

interface MemoryCard {
  uid: string;
  pairId: string;
  kind: 'concept' | 'application';
  text: string;
}

function playTone(enabled: boolean, freq: number, duration = 0.12, type: OscillatorType = 'sine') {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    osc.onended = () => {
      void ctx.close();
    };
  } catch {
    // Ignore audio context blocks
  }
}

export const Module5Games: React.FC<Module5GamesProps> = ({
  completedActions,
  onAwardAction,
  onUnlockBadge,
  isReadingMode = false,
}) => {
  const { t, language } = useTranslation();
  const [activeGame, setActiveGame] = useState<ActiveGameTab>('blitz');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [blitzPhase, setBlitzPhase] = useState<GamePhase>('TITLE_MENU');
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzStreak, setBlitzStreak] = useState(0);
  const [blitzChoice, setBlitzChoice] = useState<BlitzCategory | null>(null);

  const [wsPhase, setWsPhase] = useState<GamePhase>('TITLE_MENU');
  const [wsStartCell, setWsStartCell] = useState<{ r: number; c: number } | null>(null);
  const [wsFoundWords, setWsFoundWords] = useState<string[]>([]);
  const [wsHintWord, setWsHintWord] = useState<string | null>(null);
  const [wsLastMessage, setWsLastMessage] = useState<string>('Toca la primera y la última letra de cada palabra.');

  const [memPhase, setMemPhase] = useState<GamePhase>('TITLE_MENU');
  const [memCards, setMemCards] = useState<MemoryCard[]>([]);
  const [memFlipped, setMemFlipped] = useState<string[]>([]);
  const [memMatchedPairs, setMemMatchedPairs] = useState<string[]>([]);
  const [memMoves, setMemMoves] = useState(0);
  const [memLesson, setMemLesson] = useState<string | null>(null);

  const gamesWonCount = ['m5_blitz_won', 'm5_wordsearch_won', 'm5_memory_won'].filter((id) =>
    completedActions.includes(id)
  ).length;

  useEffect(() => {
    if (gamesWonCount >= 2) {
      onUnlockBadge('playful_master', 'Maestro Lúdico SciTech', 50);
    }
  }, [gamesWonCount, onUnlockBadge]);

  const currentBlitzQ = BLITZ_QUESTIONS[blitzIdx];

  const startBlitz = () => {
    setBlitzPhase('PLAYING');
    setBlitzIdx(0);
    setBlitzScore(0);
    setBlitzStreak(0);
    setBlitzChoice(null);
  };

  const handleBlitzAnswer = (cat: BlitzCategory) => {
    if (blitzChoice) return;
    setBlitzChoice(cat);
    const isCorrect = cat === currentBlitzQ.correctCategory;
    if (isCorrect) {
      const nextStreak = blitzStreak + 1;
      setBlitzStreak(nextStreak);
      setBlitzScore((s) => s + 100 + (nextStreak - 1) * 25);
      playTone(soundEnabled, 660, 0.14);
    } else {
      setBlitzStreak(0);
      playTone(soundEnabled, 240, 0.18, 'triangle');
    }
  };

  const nextBlitzQuestion = () => {
    if (blitzIdx < BLITZ_QUESTIONS.length - 1) {
      setBlitzIdx((i) => i + 1);
      setBlitzChoice(null);
    } else {
      setBlitzPhase('GAME_OVER');
      playTone(soundEnabled, 880, 0.22);
      if (blitzScore >= 400) {
        onAwardAction('m5_blitz_won', 45, 'Clasificador Relámpago superado');
      }
    }
  };

  const foundCellSet = useMemo(() => {
    const set = new Set<string>();
    WORD_SEARCH_WORDS.forEach((entry) => {
      if (!wsFoundWords.includes(entry.word)) return;
      for (let i = 0; i < entry.word.length; i++) {
        const r = entry.dir === 'H' ? entry.row : entry.row + i;
        const c = entry.dir === 'H' ? entry.col + i : entry.col;
        set.add(`${r}-${c}`);
      }
    });
    return set;
  }, [wsFoundWords]);

  const startWordSearch = () => {
    setWsPhase('PLAYING');
    setWsStartCell(null);
    setWsFoundWords([]);
    setWsHintWord(null);
    setWsLastMessage('Toca la primera letra y luego la última letra de una palabra.');
  };

  const handleCellTap = (r: number, c: number) => {
    if (!wsStartCell) {
      setWsStartCell({ r, c });
      playTone(soundEnabled, 440, 0.06);
      return;
    }

    if (wsStartCell.r === r && wsStartCell.c === c) {
      setWsStartCell(null);
      return;
    }

    const matched = WORD_SEARCH_WORDS.find((entry) => {
      const endR = entry.dir === 'H' ? entry.row : entry.row + entry.word.length - 1;
      const endC = entry.dir === 'H' ? entry.col + entry.word.length - 1 : entry.col;
      const forward =
        wsStartCell.r === entry.row &&
        wsStartCell.c === entry.col &&
        r === endR &&
        c === endC;
      const backward =
        wsStartCell.r === endR &&
        wsStartCell.c === endC &&
        r === entry.row &&
        c === entry.col;
      return forward || backward;
    });

    if (matched) {
      if (!wsFoundWords.includes(matched.word)) {
        const nextFound = [...wsFoundWords, matched.word];
        setWsFoundWords(nextFound);
        setWsHintWord(null);
        setWsLastMessage(`${t('¡Encontraste')} ${matched.word}! ${t(matched.definition)}`);
        playTone(soundEnabled, 740, 0.16);
        if (nextFound.length === WORD_SEARCH_WORDS.length) {
          setWsPhase('GAME_OVER');
          onAwardAction('m5_wordsearch_won', 50, 'Sopa de Letras Científica completada');
        }
      } else {
        setWsLastMessage(`${t('Ya habías encontrado')} ${matched.word}.`);
      }
    } else {
      playTone(soundEnabled, 220, 0.12, 'triangle');
      setWsLastMessage('Esa selección no forma una palabra clave. Intenta de nuevo.');
    }

    setWsStartCell(null);
  };

  const handleRequestHint = () => {
    const remaining = WORD_SEARCH_WORDS.find((w) => !wsFoundWords.includes(w.word));
    if (!remaining) return;
    setWsHintWord(remaining.word);
    setWsLastMessage(
      `${t('Pista: busca')} "${remaining.word}" (${t(remaining.dir === 'H' ? 'Horizontal' : 'Vertical')})`
    );
  };

  const startMemory = () => {
    const deck: MemoryCard[] = MEMORY_PAIRS.flatMap((pair) => [
      { uid: `${pair.id}-c`, pairId: pair.id, kind: 'concept', text: pair.concept },
      { uid: `${pair.id}-a`, pairId: pair.id, kind: 'application', text: pair.application },
    ]);
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    setMemCards(deck);
    setMemFlipped([]);
    setMemMatchedPairs([]);
    setMemMoves(0);
    setMemLesson('Empareja cada principio científico con su aplicación real.');
    setMemPhase('PLAYING');
  };

  const handleMemoryCardClick = (uid: string) => {
    if (memFlipped.length >= 2 || memFlipped.includes(uid)) return;
    const card = memCards.find((c) => c.uid === uid);
    if (!card || memMatchedPairs.includes(card.pairId)) return;

    const nextFlipped = [...memFlipped, uid];
    setMemFlipped(nextFlipped);
    playTone(soundEnabled, 520, 0.06);

    if (nextFlipped.length === 2) {
      setMemMoves((m) => m + 1);
      const first = memCards.find((c) => c.uid === nextFlipped[0]);
      const second = memCards.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.pairId === second.pairId) {
        const pairInfo = MEMORY_PAIRS.find((p) => p.id === first.pairId);
        const nextMatched = [...memMatchedPairs, first.pairId];
        setMemMatchedPairs(nextMatched);
        setMemFlipped([]);
        setMemLesson(
          pairInfo
            ? `${t(pairInfo.concept)} ↔ ${t(pairInfo.application)}: ${t(pairInfo.lesson)}`
            : null
        );
        playTone(soundEnabled, 780, 0.16);

        if (nextMatched.length === MEMORY_PAIRS.length) {
          setMemPhase('GAME_OVER');
          onAwardAction('m5_memory_won', 45, 'Parejas de Memoria SciTech completado');
        }
      } else {
        window.setTimeout(() => {
          setMemFlipped([]);
        }, 700);
      }
    }
  };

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
            {t('Módulo 5 · Aprendizaje Lúdico')}
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
            {t('Juegos Interactivos SciTech')}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-400">
            {t('Retos superados')}: {gamesWonCount}/3
          </span>
          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            aria-label={soundEnabled ? t('Silenciar efectos de sonido') : t('Activar efectos de sonido')}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
            )}
            <span>{soundEnabled ? t('Sonido') : t('Silencio')}</span>
          </button>
        </div>
      </header>

      <div
        role="tablist"
        aria-label={t('Selector de juegos educativos')}
        className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeGame === 'blitz'}
          onClick={() => setActiveGame('blitz')}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
            activeGame === 'blitz'
              ? 'bg-slate-900 text-white dark:bg-emerald-600'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{t('Clasificador')}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeGame === 'wordsearch'}
          onClick={() => setActiveGame('wordsearch')}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
            activeGame === 'wordsearch'
              ? 'bg-slate-900 text-white dark:bg-emerald-600'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Grid3X3 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{t('Sopa SciTech')}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeGame === 'memory'}
          onClick={() => setActiveGame('memory')}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
            activeGame === 'memory'
              ? 'bg-slate-900 text-white dark:bg-emerald-600'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Brain className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{t('Parejas')}</span>
        </button>
      </div>

      {/* GAME 1: Clasificador Relámpago */}
      {activeGame === 'blitz' && (
        <section className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${cardSurface}`}>
          {blitzPhase === 'TITLE_MENU' && (
            <div className="mx-auto max-w-xl py-4 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-600 text-white">
                <Zap className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {t('Clasificador Relámpago del Conocimiento')}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t('Lee cada situación cotidiana, científica o empresarial y clasifícala correctamente en una de las 4 formas del conocimiento o detecta si representa un riesgo ético. Supera 400 puntos para ganar +45 XP.')}
              </p>
              <button
                type="button"
                onClick={startBlitz}
                className="min-h-[48px] rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
              >
                {t('Comenzar partida')}
              </button>
            </div>
          )}

          {blitzPhase === 'PLAYING' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800 text-xs font-semibold">
                <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                  {t('Caso')} {blitzIdx + 1} / {BLITZ_QUESTIONS.length}
                </span>
                <div className="flex items-center gap-4">
                  <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
                    {t('Racha')}: x{blitzStreak}
                  </span>
                  <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                    {t('Puntaje')}: {blitzScore}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-900 p-5 text-white dark:border dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-cyan-400">{t('¿A qué categoría pertenece esta situación?')}</p>
                <p className="mt-2 font-display text-lg font-semibold leading-snug text-white">
                  “{t(currentBlitzQ.scenario)}”
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {(Object.keys(BLITZ_CATEGORY_LABELS) as BlitzCategory[]).map((cat) => {
                  const isPicked = blitzChoice === cat;
                  const isCorrect = cat === currentBlitzQ.correctCategory;
                  let btnStyle =
                    'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700';
                  if (blitzChoice) {
                    if (isCorrect) {
                      btnStyle =
                        'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100';
                    } else if (isPicked) {
                      btnStyle =
                        'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100';
                    } else {
                      btnStyle =
                        'border-slate-200 bg-slate-50/50 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600';
                    }
                  }

                  return (
                    <button
                      key={cat}
                      type="button"
                      disabled={!!blitzChoice}
                      onClick={() => handleBlitzAnswer(cat)}
                      className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${btnStyle}`}
                    >
                      <span>{t(BLITZ_CATEGORY_LABELS[cat])}</span>
                      {blitzChoice && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      )}
                      {blitzChoice && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {blitzChoice && (
                <div className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${innerSurface}`}>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    <strong>{t('Explicación:')}</strong> {t(currentBlitzQ.explanation)}
                  </p>
                  <button
                    type="button"
                    onClick={nextBlitzQuestion}
                    className="min-h-[44px] shrink-0 rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
                  >
                    {blitzIdx < BLITZ_QUESTIONS.length - 1 ? t('Siguiente caso') : t('Ver resultado')}
                  </button>
                </div>
              )}
            </div>
          )}

          {blitzPhase === 'GAME_OVER' && (
            <div className="mx-auto max-w-md py-4 text-center space-y-4">
              <Sparkles className="mx-auto h-10 w-10 text-amber-500" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {t('Puntaje final:')}{' '}
                <span className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">{blitzScore}</span>
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {blitzScore >= 400
                  ? t('Excelente criterio epistemológico y ético. ¡Has ganado +45 XP Científico!')
                  : t('Buen intento. Alcanza al menos 400 puntos para desbloquear la recompensa de XP.')}
              </p>
              <button
                type="button"
                onClick={startBlitz}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t('Jugar de nuevo')}</span>
              </button>
            </div>
          )}
        </section>
      )}

      {/* GAME 2: Sopa de Letras Científica */}
      {activeGame === 'wordsearch' && (
        <section className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${cardSurface}`}>
          {wsPhase === 'TITLE_MENU' && (
            <div className="mx-auto max-w-xl py-4 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                <Grid3X3 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {t('Sopa de Letras Científica (Sin Estrés)')}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t('Encuentra las 7 palabras clave de Ciencia, Investigación, Sostenibilidad y Gestión. Toca la primera letra y luego la última letra de cada palabra para desbloquear su definición aplicada (+50 XP).')}
              </p>
              <button
                type="button"
                onClick={startWordSearch}
                className="min-h-[48px] rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
              >
                {t('Iniciar sopa de letras')}
              </button>
            </div>
          )}

          {(wsPhase === 'PLAYING' || wsPhase === 'GAME_OVER') && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                    {t('Encontradas')}: {wsFoundWords.length} / {WORD_SEARCH_WORDS.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleRequestHint}
                      disabled={wsPhase === 'GAME_OVER'}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <HelpCircle className="h-4 w-4 text-amber-500" aria-hidden="true" />
                      <span>{t('Pista')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={startWordSearch}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{t('Reiniciar')}</span>
                    </button>
                  </div>
                </div>

                {language.code !== 'es' && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t('Nota: las palabras en la cuadrícula están en español; las definiciones aparecen en tu idioma.')}
                  </p>
                )}

                <div dir="ltr" className="mx-auto grid max-w-md grid-cols-8 gap-1.5">
                  {WORD_SEARCH_GRID.map((rowArr, r) =>
                    rowArr.map((letter, c) => {
                      const key = `${r}-${c}`;
                      const isFound = foundCellSet.has(key);
                      const isStart = wsStartCell?.r === r && wsStartCell?.c === c;
                      const hintEntry = WORD_SEARCH_WORDS.find(
                        (w) => w.word === wsHintWord && w.row === r && w.col === c
                      );

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleCellTap(r, c)}
                          aria-label={`${r + 1}-${c + 1}: ${letter}`}
                          className={`flex aspect-square min-h-[40px] w-full items-center justify-center rounded-xl border font-display text-base font-bold transition-transform active:scale-95 sm:text-lg ${
                            isStart
                              ? 'border-cyan-600 bg-cyan-600 text-white'
                              : isFound
                              ? 'border-emerald-400 bg-emerald-100 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-100'
                              : hintEntry
                              ? 'border-amber-500 bg-amber-100 text-amber-950 dark:bg-amber-900/50 dark:text-amber-100'
                              : 'border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                          }`}
                        >
                          {letter}
                        </button>
                      );
                    })
                  )}
                </div>

                <p
                  role="status"
                  className={`rounded-xl border p-3 text-xs font-medium leading-relaxed ${innerSurface} text-slate-700 dark:text-slate-200`}
                >
                  {wsPhase === 'GAME_OVER'
                    ? t('¡Completaste toda la Sopa Científica! (+50 XP Científico)')
                    : t(wsLastMessage)}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-2.5">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t('Conceptos por descubrir')}
                </h3>
                {WORD_SEARCH_WORDS.map((entry) => {
                  const isFound = wsFoundWords.includes(entry.word);
                  return (
                    <div
                      key={entry.word}
                      className={`rounded-xl border p-3 transition-colors ${
                        isFound
                          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/40'
                          : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                          {entry.word}
                        </span>
                        <span
                          className={`text-[11px] font-semibold ${
                            isFound
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {isFound ? `${t('Descubierta')} ✓` : t(entry.topic)}
                        </span>
                      </div>
                      {isFound && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {t(entry.definition)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* GAME 3: Parejas de Memoria SciTech */}
      {activeGame === 'memory' && (
        <section className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${cardSurface}`}>
          {memPhase === 'TITLE_MENU' && (
            <div className="mx-auto max-w-xl py-4 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500 text-white">
                <Gamepad2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {t('Parejas SciTech: Ciencia → Tecnología')}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t('Voltea las tarjetas para conectar cada principio científico o reto de investigación con la tecnología ética que lo transforma en solución real (+45 XP).')}
              </p>
              <button
                type="button"
                onClick={startMemory}
                className="min-h-[48px] rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700"
              >
                {t('Repartir tarjetas')}
              </button>
            </div>
          )}

          {(memPhase === 'PLAYING' || memPhase === 'GAME_OVER') && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800 text-xs font-semibold">
                <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
                  {t('Parejas')}: {memMatchedPairs.length} / {MEMORY_PAIRS.length} · {t('Intentos')}: {memMoves}
                </span>
                <button
                  type="button"
                  onClick={startMemory}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{t('Reiniciar')}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {memCards.map((card) => {
                  const isMatched = memMatchedPairs.includes(card.pairId);
                  const isVisible = isMatched || memFlipped.includes(card.uid);
                  return (
                    <button
                      key={card.uid}
                      type="button"
                      disabled={isVisible}
                      onClick={() => handleMemoryCardClick(card.uid)}
                      className={`flex min-h-[96px] flex-col items-center justify-center rounded-2xl border p-3 text-center transition-all duration-200 ${
                        isMatched
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100'
                          : isVisible
                          ? 'border-cyan-500 bg-white text-slate-900 shadow-sm dark:border-cyan-500 dark:bg-slate-800 dark:text-slate-100'
                          : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 dark:border-slate-700 dark:bg-slate-950'
                      }`}
                    >
                      {isVisible ? (
                        <>
                          <span className="text-[10px] font-semibold text-cyan-700 dark:text-cyan-400">
                            {card.kind === 'concept' ? t('Principio / Reto') : t('Solución Tech')}
                          </span>
                          <span className="mt-1 text-xs font-bold leading-snug">{t(card.text)}</span>
                        </>
                      ) : (
                        <span className="font-display text-sm font-bold text-slate-400">
                          SciTech ?
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {memLesson && (
                <div
                  role="status"
                  className={`rounded-xl border p-3.5 text-xs font-medium leading-relaxed ${
                    memPhase === 'GAME_OVER'
                      ? 'border-emerald-500 bg-emerald-900 text-emerald-50'
                      : `${innerSurface} text-slate-700 dark:text-slate-200`
                  }`}
                >
                  {memPhase === 'GAME_OVER'
                    ? `${t('¡Todas las parejas conectadas!')} (${memMoves} ${t('intentos')}, +45 XP) · ${memLesson}`
                    : t(memLesson)}
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
