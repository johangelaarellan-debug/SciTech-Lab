import { useCallback, useEffect, useState } from 'react';
import { BadgeId } from '../types/scitech';

export interface GamificationState {
  xp: number;
  completedActions: string[];
  unlockedBadges: BadgeId[];
}

export interface RewardToast {
  id: number;
  message: string;
  xpDelta?: number;
  badgeTitle?: string;
}

const STORAGE_KEY = 'scitech_lab_progress_v1';

const DEFAULT_STATE: GamificationState = {
  xp: 0,
  completedActions: [],
  unlockedBadges: [],
};

export function getScientistLevel(xp: number): { title: string; nextThreshold: number; progress: number } {
  if (xp < 100) {
    return { title: 'Aprendiz Curioso', nextThreshold: 100, progress: xp };
  }
  if (xp < 220) {
    return { title: 'Investigador en Formación', nextThreshold: 220, progress: Math.round(((xp - 100) / 120) * 100) };
  }
  if (xp < 360) {
    return { title: 'Científico Aplicado', nextThreshold: 360, progress: Math.round(((xp - 220) / 140) * 100) };
  }
  return { title: 'Arquitecto SciTech', nextThreshold: 500, progress: Math.min(100, Math.round(((xp - 360) / 140) * 100)) };
}

export function useGamification() {
  const [state, setState] = useState<GamificationState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<GamificationState>;
        return {
          xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
          completedActions: Array.isArray(parsed.completedActions) ? parsed.completedActions : [],
          unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
        };
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_STATE;
  });

  const [toast, setToast] = useState<RewardToast | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const awardAction = useCallback((actionId: string, xpAmount: number, label: string) => {
    setState((prev) => {
      if (prev.completedActions.includes(actionId)) {
        return prev;
      }
      setToast({
        id: Date.now(),
        message: label,
        xpDelta: xpAmount,
      });
      return {
        ...prev,
        xp: prev.xp + xpAmount,
        completedActions: [...prev.completedActions, actionId],
      };
    });
  }, []);

  const unlockBadge = useCallback((badgeId: BadgeId, badgeTitle: string, bonusXp = 40) => {
    setState((prev) => {
      if (prev.unlockedBadges.includes(badgeId)) {
        return prev;
      }
      setToast({
        id: Date.now(),
        message: `Insignia desbloqueada: ${badgeTitle}`,
        xpDelta: bonusXp,
        badgeTitle,
      });
      return {
        ...prev,
        xp: prev.xp + bonusXp,
        unlockedBadges: [...prev.unlockedBadges, badgeId],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setToast({
      id: Date.now(),
      message: 'Progreso del laboratorio reiniciado',
    });
  }, []);

  return {
    xp: state.xp,
    completedActions: state.completedActions,
    unlockedBadges: state.unlockedBadges,
    level: getScientistLevel(state.xp),
    toast,
    awardAction,
    unlockBadge,
    resetProgress,
  };
}
