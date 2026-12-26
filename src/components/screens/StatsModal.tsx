import React, { useState } from 'react';
import { X, Trophy, Coins, Lightbulb, Check, Flame, Star, Target } from 'lucide-react';
import { PUZZLE_TYPE_META, PuzzleType, SaveState } from '../../types/game';
import { ACHIEVEMENTS, getThreeStarCount, getTotalStars } from '../../data/achievements';

interface Props {
  save: SaveState;
  onClose: () => void;
  onClaimAchievement: (id: string) => void;
}

const ALL_TYPES: PuzzleType[] = [
  'hidden', 'diff', 'math', 'logic', 'drag', 'rope', 'escape', 'memory', 'riddle', 'tricky',
];

export const StatsModal: React.FC<Props> = ({ save, onClose, onClaimAchievement }) => {
  const [tab, setTab] = useState<'stats' | 'badges'>('stats');
  const totalSolved = Object.values(save.levelProgress).filter((p) => p.solved).length;
  const totalStars = getTotalStars(save);
  const threeStars = getThreeStarCount(save);
  const accuracy =
    save.totalAttempts > 0
      ? Math.min(100, Math.round((save.totalSolved / Math.max(save.totalSolved, save.totalAttempts)) * 100))
      : 100;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-[360px] max-h-[88vh] bm-card rounded-[2rem] p-5 flex flex-col gap-3 animate-bm-pop overflow-hidden">
        <div className="flex items-center justify-between shrink-0">
          <h2 className="font-display font-extrabold text-xl text-[var(--bm-ink)]">
            Brain Profile
          </h2>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl hover:bg-black/5">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[var(--bm-surface-alt)] shrink-0">
          <button
            type="button"
            onClick={() => setTab('stats')}
            className={`py-1.5 rounded-lg text-xs font-bold transition-colors ${
              tab === 'stats' ? 'bg-[var(--bm-surface)] shadow-sm text-[var(--bm-ink)]' : 'text-[var(--bm-ink-muted)]'
            }`}
          >
            Statistics
          </button>
          <button
            type="button"
            onClick={() => setTab('badges')}
            className={`py-1.5 rounded-lg text-xs font-bold transition-colors ${
              tab === 'badges' ? 'bg-[var(--bm-surface)] shadow-sm text-[var(--bm-ink)]' : 'text-[var(--bm-ink-muted)]'
            }`}
          >
            Achievements ({save.claimedAchievements.length}/{ACHIEVEMENTS.length})
          </button>
        </div>

        <div className="flex-1 bm-scroll pr-1 flex flex-col gap-3">
          {tab === 'stats' ? (
            <>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-2xl bm-card-alt flex flex-col gap-0.5">
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-[var(--bm-ink-muted)]">
                    <Target className="w-3.5 h-3.5 text-sky-500" /> Levels Solved
                  </span>
                  <span className="font-mono-num font-extrabold text-2xl text-[var(--bm-ink)]">
                    {totalSolved}
                  </span>
                </div>
                <div className="p-3 rounded-2xl bm-card-alt flex flex-col gap-0.5">
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-[var(--bm-ink-muted)]">
                    <Star className="w-3.5 h-3.5 text-amber-500" /> Total Stars
                  </span>
                  <span className="font-mono-num font-extrabold text-2xl text-[var(--bm-ink)]">
                    {totalStars}
                  </span>
                </div>
                <div className="p-3 rounded-2xl bm-card-alt flex flex-col gap-0.5">
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-[var(--bm-ink-muted)]">
                    <Flame className="w-3.5 h-3.5 text-rose-500" /> Best Streak
                  </span>
                  <span className="font-mono-num font-extrabold text-2xl text-[var(--bm-ink)]">
                    {save.bestStreak}
                  </span>
                </div>
                <div className="p-3 rounded-2xl bm-card-alt flex flex-col gap-0.5">
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-[var(--bm-ink-muted)]">
                    <Trophy className="w-3.5 h-3.5 text-emerald-500" /> 3-Star Levels
                  </span>
                  <span className="font-mono-num font-extrabold text-2xl text-[var(--bm-ink)]">
                    {threeStars}
                  </span>
                </div>
              </div>

              <div className="text-xs font-medium text-[var(--bm-ink-muted)] flex justify-between px-1">
                <span>Solve Accuracy</span>
                <span className="font-mono-num font-bold text-[var(--bm-ink)]">{accuracy}%</span>
              </div>

              {/* Category Mastery */}
              <div className="flex flex-col gap-2 pt-1">
                <h3 className="font-display font-bold text-xs text-[var(--bm-ink)]">Category Mastery</h3>
                {ALL_TYPES.map((type) => {
                  const meta = PUZZLE_TYPE_META[type];
                  const solved = save.categoryStats[type]?.solved ?? 0;
                  const pct = Math.min(100, Math.round((solved / 10) * 100));
                  return (
                    <div key={type} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-[var(--bm-ink)]">{meta.label}</span>
                        <span className="font-mono-num text-[var(--bm-ink-muted)]">{solved} solved</span>
                      </div>
                      <div className="h-2 rounded-full bg-black/10 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: meta.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            ACHIEVEMENTS.map((ach) => {
              const value = ach.metric(save);
              const done = value >= ach.target;
              const claimed = save.claimedAchievements.includes(ach.id);
              const pct = Math.min(100, Math.round((value / ach.target) * 100));
              return (
                <div
                  key={ach.id}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${
                    done && !claimed
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bm-card-alt border-transparent'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-bold text-sm text-[var(--bm-ink)]">
                      {ach.title}
                    </div>
                    <div className="text-[11px] text-[var(--bm-ink-muted)] leading-snug">
                      {ach.description}
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-black/10 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono-num font-bold text-[var(--bm-ink-muted)]">
                        {Math.min(value, ach.target)}/{ach.target}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0">
                    {claimed ? (
                      <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                        <Check className="w-4 h-4" />
                      </span>
                    ) : done ? (
                      <button
                        type="button"
                        onClick={() => onClaimAchievement(ach.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500 text-white text-xs font-bold active:scale-95"
                      >
                        Claim
                      </button>
                    ) : (
                      <div className="flex flex-col items-end text-[10px] font-mono-num font-bold text-[var(--bm-ink-muted)]">
                        <span className="flex items-center gap-0.5 text-amber-600">
                          <Coins className="w-3 h-3" /> {ach.coinReward}
                        </span>
                        <span className="flex items-center gap-0.5 text-sky-600">
                          <Lightbulb className="w-3 h-3" /> +{ach.hintReward}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
