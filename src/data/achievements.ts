import { AchievementDef, SaveState } from '../types/game';

const countSolvedInRange = (save: SaveState, start: number, end: number): number => {
  let n = 0;
  for (let i = start; i <= end; i++) {
    if (save.levelProgress[i]?.solved) n++;
  }
  return n;
};

const totalStars = (save: SaveState): number =>
  Object.values(save.levelProgress).reduce((sum, p) => sum + (p.stars || 0), 0);

const threeStarCount = (save: SaveState): number =>
  Object.values(save.levelProgress).reduce((sum, p) => sum + (p.stars === 3 ? 1 : 0), 0);

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_spark',
    title: 'First Spark',
    description: 'Solve your very first puzzle level.',
    icon: 'bulb',
    coinReward: 30,
    hintReward: 1,
    target: 1,
    metric: (s) => countSolvedInRange(s, 1, 100),
  },
  {
    id: 'beginner_grad',
    title: 'Warmup Champion',
    description: 'Complete all 10 Beginner levels.',
    icon: 'star',
    coinReward: 80,
    hintReward: 2,
    target: 10,
    metric: (s) => countSolvedInRange(s, 1, 10),
  },
  {
    id: 'rising_mind',
    title: 'Rising Mind',
    description: 'Solve 25 unique puzzle levels.',
    icon: 'brain',
    coinReward: 120,
    hintReward: 2,
    target: 25,
    metric: (s) => countSolvedInRange(s, 1, 100),
  },
  {
    id: 'halfway_hero',
    title: 'Halfway Hero',
    description: 'Solve 50 unique puzzle levels.',
    icon: 'medal',
    coinReward: 200,
    hintReward: 3,
    target: 50,
    metric: (s) => countSolvedInRange(s, 1, 100),
  },
  {
    id: 'grand_master',
    title: 'Brain Master',
    description: 'Conquer all 100 main puzzle levels.',
    icon: 'crown',
    coinReward: 500,
    hintReward: 5,
    target: 100,
    metric: (s) => countSolvedInRange(s, 1, 100),
  },
  {
    id: 'hot_streak',
    title: 'Sharp Streak',
    description: 'Reach a win streak of 7 levels.',
    icon: 'flame',
    coinReward: 90,
    hintReward: 1,
    target: 7,
    metric: (s) => s.bestStreak,
  },
  {
    id: 'perfectionist',
    title: 'Perfectionist',
    description: 'Earn 3 stars on 15 different levels.',
    icon: 'gem',
    coinReward: 120,
    hintReward: 2,
    target: 15,
    metric: threeStarCount,
  },
  {
    id: 'star_collector',
    title: 'Star Collector',
    description: 'Collect 100 total stars across levels.',
    icon: 'trophy',
    coinReward: 180,
    hintReward: 3,
    target: 100,
    metric: totalStars,
  },
  {
    id: 'rope_ninja',
    title: 'Rope Ninja',
    description: 'Solve 5 Cut the Rope puzzles.',
    icon: 'scissors',
    coinReward: 60,
    hintReward: 1,
    target: 5,
    metric: (s) => s.categoryStats.rope?.solved ?? 0,
  },
  {
    id: 'escape_artist',
    title: 'Escape Artist',
    description: 'Escape 5 locked room puzzles.',
    icon: 'key',
    coinReward: 70,
    hintReward: 1,
    target: 5,
    metric: (s) => s.categoryStats.escape?.solved ?? 0,
  },
  {
    id: 'eagle_eye',
    title: 'Eagle Eye',
    description: 'Solve 10 Hidden Object or Diff puzzles.',
    icon: 'eye',
    coinReward: 80,
    hintReward: 1,
    target: 10,
    metric: (s) => (s.categoryStats.hidden?.solved ?? 0) + (s.categoryStats.diff?.solved ?? 0),
  },
  {
    id: 'stylist',
    title: 'Style Collector',
    description: 'Unlock 2 extra visual themes.',
    icon: 'palette',
    coinReward: 75,
    hintReward: 1,
    target: 2,
    metric: (s) => Math.max(0, s.ownedThemes.length - 1),
  },
];

export function getTotalStars(save: SaveState): number {
  return totalStars(save);
}

export function getThreeStarCount(save: SaveState): number {
  return threeStarCount(save);
}
