import React, { useState } from 'react';
import { ArrowLeft, Lock, Star, Sparkles } from 'lucide-react';
import {
  DifficultyTier,
  LevelDefinition,
  PUZZLE_TYPE_META,
  SaveState,
  TIER_ORDER,
} from '../../types/game';
import { ALL_LEVELS } from '../../data/levels';
import { getTotalStars } from '../../data/achievements';

interface Props {
  save: SaveState;
  onSelectLevel: (level: LevelDefinition) => void;
  onBack: () => void;
}

const TIER_RANGE: Record<DifficultyTier, string> = {
  Beginner: '1–10',
  'Easy-Medium': '11–30',
  'Medium-Hard': '31–50',
  Hard: '51–70',
  Expert: '71–90',
  Master: '91–100',
  Bonus: 'Special',
};

export const LevelSelect: React.FC<Props> = ({ save, onSelectLevel, onBack }) => {
  const [tierFilter, setTierFilter] = useState<'ALL' | DifficultyTier>('ALL');
  const totalStars = getTotalStars(save);

  const visibleTiers = tierFilter === 'ALL' ? TIER_ORDER : [tierFilter];

  const isUnlocked = (lvl: LevelDefinition) => {
    if (lvl.isBonus) {
      return totalStars >= (lvl.unlockStars ?? 999);
    }
    return lvl.id <= save.unlockedLevel;
  };

  return (
    <div className="w-full h-full flex flex-col safe-top safe-bottom">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--bm-border)]">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-xl bm-card flex items-center justify-center text-[var(--bm-ink)] active:scale-95"
          aria-label="Back to menu"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="text-center">
          <h2 className="font-display font-extrabold text-lg text-[var(--bm-ink)] leading-tight">
            Level Map
          </h2>
          <div className="text-[11px] font-semibold text-[var(--bm-ink-muted)] font-mono-num">
            {Object.values(save.levelProgress).filter((p) => p.solved).length}/100 Solved
          </div>
        </div>

        <div className="flex items-center gap-1 bm-card px-2.5 py-1.5 rounded-xl font-mono-num text-xs font-bold text-[var(--bm-ink)]">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
          <span>{totalStars}</span>
        </div>
      </div>

      {/* Tier Filter Tabs */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 overflow-x-auto no-scrollbar shrink-0">
        <button
          type="button"
          onClick={() => setTierFilter('ALL')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
            tierFilter === 'ALL'
              ? 'bg-[var(--bm-ink)] text-white'
              : 'bm-card text-[var(--bm-ink-muted)]'
          }`}
        >
          All (105)
        </button>
        {TIER_ORDER.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTierFilter(t)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
              tierFilter === t
                ? 'bg-[var(--bm-primary)] text-white'
                : 'bm-card text-[var(--bm-ink-muted)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Scrollable Level Grid */}
      <div className="flex-1 bm-scroll px-4 pb-6 flex flex-col gap-5">
        {visibleTiers.map((tier) => {
          const levels = ALL_LEVELS.filter((l) => l.tier === tier);
          return (
            <div key={tier} className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between px-0.5">
                <div className="flex items-center gap-1.5">
                  {tier === 'Bonus' && <Sparkles className="w-4 h-4 text-amber-500" />}
                  <h3 className="font-display font-bold text-sm text-[var(--bm-ink)]">{tier}</h3>
                </div>
                <span className="text-[11px] font-mono-num text-[var(--bm-ink-muted)]">
                  {TIER_RANGE[tier]}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {levels.map((lvl) => {
                  const unlocked = isUnlocked(lvl);
                  const prog = save.levelProgress[lvl.id];
                  const solved = Boolean(prog?.solved);
                  const meta = PUZZLE_TYPE_META[lvl.type];

                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onSelectLevel(lvl)}
                      className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center gap-0.5 transition-transform active:scale-95 ${
                        !unlocked
                          ? 'bm-card-alt opacity-55 cursor-not-allowed'
                          : solved
                          ? 'bm-card border-2 border-emerald-400/80'
                          : lvl.isBonus
                          ? 'bg-amber-50 border-2 border-amber-400 text-amber-900'
                          : 'bm-card border-2 border-transparent hover:border-[var(--bm-secondary)]'
                      }`}
                    >
                      {!unlocked ? (
                        <>
                          <Lock className="w-3.5 h-3.5 text-[var(--bm-ink-muted)]" />
                          {lvl.isBonus && (
                            <span className="text-[9px] font-mono-num font-bold text-[var(--bm-ink-muted)]">
                              {lvl.unlockStars}★
                            </span>
                          )}
                        </>
                      ) : (
                        <>
                          <span
                            className="font-display font-extrabold text-sm leading-none"
                            style={{ color: solved ? 'var(--bm-ink)' : meta.color }}
                          >
                            {lvl.displayNumber}
                          </span>
                          {solved ? (
                            <div className="flex items-center gap-0.5 mt-0.5">
                              {[1, 2, 3].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-2.5 h-2.5 ${
                                    s <= (prog?.stars ?? 0)
                                      ? 'text-amber-500 fill-amber-400'
                                      : 'text-slate-300'
                                  }`}
                                />
                              ))}
                            </div>
                          ) : (
                            <span className="text-[9px] font-semibold text-[var(--bm-ink-muted)] truncate max-w-[90%]">
                              {meta.short}
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
