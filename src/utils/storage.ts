import { CategoryStat, PuzzleType, SaveState } from '../types/game';

const STORAGE_KEY = 'brain_master_tricky_save_v1';

const ALL_TYPES: PuzzleType[] = [
  'hidden', 'diff', 'math', 'logic', 'drag', 'rope', 'escape', 'memory', 'riddle', 'tricky',
];

function emptyCategoryStats(): Record<PuzzleType, CategoryStat> {
  const out = {} as Record<PuzzleType, CategoryStat>;
  ALL_TYPES.forEach((t) => {
    out[t] = { played: 0, solved: 0, firstTry: 0, hintsUsed: 0 };
  });
  return out;
}

export function getTodayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createInitialSave(): SaveState {
  return {
    version: 1,
    coins: 60,
    hints: 3, // Start with 3 free hints as requested
    unlockedLevel: 1,
    levelProgress: {},
    soundOn: true,
    musicOn: true,
    hapticsOn: true,
    activeTheme: 'sunny',
    ownedThemes: ['sunny'],
    dailyStreak: 1,
    lastLoginDate: getTodayStr(),
    claimedDailyLogin: false,
    dailyChallengeDate: getTodayStr(),
    dailyChallengeDone: false,
    currentStreak: 0,
    bestStreak: 0,
    totalAttempts: 0,
    totalSolved: 0,
    totalHintsUsed: 0,
    totalPlaySeconds: 0,
    claimedAchievements: [],
    categoryStats: emptyCategoryStats(),
    bonusJarLastClaim: '',
  };
}

export function loadSave(): SaveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSave();
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const base = createInitialSave();
    const merged: SaveState = {
      ...base,
      ...parsed,
      categoryStats: {
        ...base.categoryStats,
        ...(parsed.categoryStats ?? {}),
      },
      levelProgress: parsed.levelProgress ?? {},
      ownedThemes: Array.isArray(parsed.ownedThemes) && parsed.ownedThemes.length > 0
        ? parsed.ownedThemes
        : ['sunny'],
      claimedAchievements: Array.isArray(parsed.claimedAchievements)
        ? parsed.claimedAchievements
        : [],
    };

    // Update daily streak and reset daily flags when a new day starts
    const today = getTodayStr();
    if (merged.lastLoginDate !== today) {
      merged.dailyStreak = merged.lastLoginDate === getYesterdayStr()
        ? (merged.dailyStreak % 7) + 1
        : 1;
      merged.lastLoginDate = today;
      merged.claimedDailyLogin = false;
    }
    if (merged.dailyChallengeDate !== today) {
      merged.dailyChallengeDate = today;
      merged.dailyChallengeDone = false;
    }
    return merged;
  } catch {
    return createInitialSave();
  }
}

export function persistSave(save: SaveState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // ignore storage quota errors
  }
}

export function clearSave(): SaveState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return createInitialSave();
}

export function getDailyChallengeLevelId(): number {
  const today = getTodayStr();
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    hash = (hash * 31 + today.charCodeAt(i)) % 100000;
  }
  return (hash % 100) + 1;
}

export function getDailyRewardForDay(day: number): { coins: number; hints: number } {
  const rewards = [
    { coins: 30, hints: 1 },
    { coins: 45, hints: 0 },
    { coins: 60, hints: 1 },
    { coins: 75, hints: 0 },
    { coins: 90, hints: 1 },
    { coins: 110, hints: 1 },
    { coins: 180, hints: 3 },
  ];
  return rewards[(Math.max(1, day) - 1) % 7];
}
