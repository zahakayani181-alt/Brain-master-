export type PuzzleType =
  | 'hidden'
  | 'diff'
  | 'math'
  | 'logic'
  | 'drag'
  | 'rope'
  | 'escape'
  | 'memory'
  | 'riddle'
  | 'tricky';

export type DifficultyTier =
  | 'Beginner'
  | 'Easy-Medium'
  | 'Medium-Hard'
  | 'Hard'
  | 'Expert'
  | 'Master'
  | 'Bonus';

export type Screen =
  | 'menu'
  | 'levels'
  | 'game';

export type ModalType =
  | null
  | 'daily'
  | 'stats'
  | 'settings';

export type MascotMood =
  | 'idle'
  | 'thinking'
  | 'happy'
  | 'oops'
  | 'hint'
  | 'victory';

export interface SceneProp {
  id: string;
  icon: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  size: number; // px relative to 320px canvas
  color?: string;
  secondaryColor?: string;
  rotate?: number;
  opacity?: number;
  flipX?: boolean;
  label?: string;
  z?: number;
}

export interface HiddenConfig {
  kind: 'hidden';
  bg: string;
  accentBg?: string;
  targetId: string;
  targetIds?: string[]; // support multi-object finding
  targetName: string;
  props: SceneProp[];
  coverIds?: string[]; // props the player can drag aside to reveal the target!
}

export interface DiffMutation {
  id: string;
  x: number; // 0-100
  y: number; // 0-100
  radius: number; // % hit radius
  action: 'missing' | 'color' | 'rotate' | 'flip' | 'scale' | 'extra';
  newColor?: string;
  newRotate?: number;
  newScale?: number;
  extraProp?: SceneProp;
  note: string;
}

export interface DiffConfig {
  kind: 'diff';
  bg: string;
  props: SceneProp[];
  diffs: DiffMutation[];
}

export interface VisualEquationRow {
  items: { icon: string; count?: number; color?: string; label?: string }[];
  operator?: string;
  result: string;
}

export interface MathLogicConfig {
  kind: 'math' | 'logic' | 'riddle';
  visualType:
    | 'equations'
    | 'cards'
    | 'sequence'
    | 'scale'
    | 'clock'
    | 'switches'
    | 'rebus'
    | 'silhouette'
    | 'grid'
    | 'scene'
    | 'doors';
  equations?: VisualEquationRow[];
  sequence?: string[];
  cards?: { title: string; subtitle?: string; icon?: string; color?: string }[];
  sceneProps?: SceneProp[];
  sceneBg?: string;
  scaleLeft?: { icon: string; color?: string; label?: string }[];
  scaleRight?: { icon: string; color?: string; label?: string }[];
  scaleTilt?: 'left' | 'right' | 'even';
  clockTime?: { hour: number; minute: number; label?: string };
  gridCells?: string[][];
  inputMode: 'choices' | 'keypad' | 'tap-card';
  choices?: string[];
  answer: string;
  alternateAnswers?: string[];
  unit?: string;
  cardCorrectIndex?: number;
}

export interface DragItem {
  id: string;
  icon: string;
  x: number;
  y: number;
  size: number;
  color?: string;
  secondaryColor?: string;
  label?: string;
  draggable: boolean;
  isTarget?: boolean;
  isObstacle?: boolean;
  combineWith?: string; // combine this item with another item
  revealUnder?: string; // uncover this prop id to make it tappable/draggable
}

export interface DragZone {
  id: string;
  x: number;
  y: number;
  radius: number;
  label?: string;
  icon?: string;
  accepts: string[]; // item ids accepted
  color?: string;
}

export interface DragConfig {
  kind: 'drag';
  mode: 'drop-zone' | 'uncover-tap' | 'combine' | 'stack-count' | 'drag-out';
  bg: string;
  items: DragItem[];
  zones?: DragZone[];
  requiredDrops?: number;
  tapTargetId?: string;
  combinePair?: [string, string];
  resultIcon?: string;
  resultLabel?: string;
}

export interface RopeItem {
  id: string;
  anchorX: number; // 0-100
  anchorY: number; // 0-100
  endX: number; // 0-100
  endY: number; // 0-100
  color: string;
  payloadIcon: string;
  payloadColor?: string;
  payloadLabel?: string;
  correct: boolean;
  cutOrder?: number; // for sequence rope puzzles (1, 2...)
  danger?: boolean;
  basketX?: number; // visual destination
  basketY?: number;
  basketIcon?: string;
}

export interface RopeConfig {
  kind: 'rope';
  bg: string;
  goalLabel: string;
  goalX: number;
  goalY: number;
  goalIcon: string;
  goalColor?: string;
  ropes: RopeItem[];
  requiredCorrectCount: number;
  inOrder?: boolean;
  wrongNote?: string;
}

export interface EscapeHotspot {
  id: string;
  x: number;
  y: number;
  size: number;
  icon: string;
  color?: string;
  label: string;
  state: 'idle' | 'opened';
  requiresItem?: string;
  requiresCode?: string;
  codePrompt?: string;
  givesItem?: { id: string; icon: string; name: string; color?: string };
  givesClue?: string;
  isExit?: boolean;
  opensIcon?: string;
  moveTo?: { x: number; y: number };
}

export interface EscapeConfig {
  kind: 'escape';
  roomTheme: string;
  wallColor: string;
  floorColor: string;
  hotspots: EscapeHotspot[];
}

export interface MemoryConfig {
  kind: 'memory';
  mode: 'pairs' | 'sequence' | 'vanish' | 'order';
  studySeconds: number;
  icons: string[];
  colors?: string[];
  gridCols: number;
  sequenceSteps?: number[]; // indices for Simon-style sequence
  vanishIndex?: number; // index that disappears
  orderCount?: number; // how many numbered cards to remember
}

export interface TrickyConfig {
  kind: 'tricky';
  mode:
    | 'dont-touch'      // wait N seconds without pressing the tempting button
    | 'tap-title'       // tap a specific word/number inside the prompt
    | 'multi-tap'       // tap object N times to crack/open/wake
    | 'catch-moving'    // tap a fast-moving or dodging object
    | 'wipe-clean'      // swipe/rub over fog/dirt to reveal the button
    | 'dark-switch'     // turn off/on the lights using the hidden switch
    | 'hold-charge'     // hold button for N seconds
    | 'drag-prompt'     // drag a blocking banner/object away from the answer
    | 'dodge-button'    // trap button runs away, tap the hidden real answer
    | 'count-secret';   // tricky answer found by moving objects first
  bg: string;
  targetIcon: string;
  targetLabel?: string;
  targetColor?: string;
  decoyIcon?: string;
  decoyLabel?: string;
  decoyColor?: string;
  durationSec?: number;
  tapCount?: number;
  promptHighlight?: string; // word to tap in 'tap-title'
  options?: string[];
  answer?: string;
  extraText?: string;
  props?: SceneProp[];
}

export type PuzzleConfig =
  | HiddenConfig
  | DiffConfig
  | MathLogicConfig
  | DragConfig
  | RopeConfig
  | EscapeConfig
  | MemoryConfig
  | TrickyConfig;

export interface LevelDefinition {
  id: number; // 1..100 for main, 101..105 for bonus
  displayNumber: string; // "1".."100" or "B1".."B5"
  title: string;
  prompt: string;
  type: PuzzleType;
  tier: DifficultyTier;
  maxAttempts: number;
  coinReward: number;
  hints: [string, string]; // Tier 1 subtle nudge, Tier 2 strong clue
  solutionText: string; // Funny / satisfying aha explanation
  isBonus?: boolean;
  unlockStars?: number;
  config: PuzzleConfig;
}

export interface CategoryStat {
  played: number;
  solved: number;
  firstTry: number;
  hintsUsed: number;
}

export interface LevelProgress {
  solved: boolean;
  stars: number; // 0-3
  bestTimeSec: number;
  attempts: number;
}

export interface ThemeDef {
  id: string;
  name: string;
  cost: number;
  preview: string[];
  vars: Record<string, string>;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  coinReward: number;
  hintReward: number;
  target: number;
  metric: (save: SaveState) => number;
}

export interface SaveState {
  version: number;
  coins: number;
  hints: number;
  unlockedLevel: number; // 1..100
  levelProgress: Record<number, LevelProgress>;
  soundOn: boolean;
  musicOn: boolean;
  hapticsOn: boolean;
  activeTheme: string;
  ownedThemes: string[];
  dailyStreak: number;
  lastLoginDate: string; // YYYY-MM-DD
  claimedDailyLogin: boolean;
  dailyChallengeDate: string;
  dailyChallengeDone: boolean;
  currentStreak: number;
  bestStreak: number;
  totalAttempts: number;
  totalSolved: number;
  totalHintsUsed: number;
  totalPlaySeconds: number;
  claimedAchievements: string[];
  categoryStats: Record<PuzzleType, CategoryStat>;
  bonusJarLastClaim: string;
}

export const PUZZLE_TYPE_META: Record<PuzzleType, { label: string; color: string; short: string }> = {
  hidden: { label: 'Hidden Object', color: '#0ea5e9', short: 'Find' },
  diff: { label: 'Spot Difference', color: '#f97316', short: 'Diff' },
  math: { label: 'Tricky Math', color: '#2563eb', short: 'Math' },
  logic: { label: 'Logic Reasoning', color: '#7c3aed', short: 'Logic' },
  drag: { label: 'Move Objects', color: '#10b981', short: 'Move' },
  rope: { label: 'Cut the Rope', color: '#e11d48', short: 'Rope' },
  escape: { label: 'Escape Room', color: '#d97706', short: 'Escape' },
  memory: { label: 'Memory', color: '#0891b2', short: 'Memory' },
  riddle: { label: 'Picture Riddle', color: '#db2777', short: 'Riddle' },
  tricky: { label: 'Unexpected Trick', color: '#4f46e5', short: 'Trick' },
};

export const TIER_ORDER: DifficultyTier[] = [
  'Beginner',
  'Easy-Medium',
  'Medium-Hard',
  'Hard',
  'Expert',
  'Master',
  'Bonus',
];
