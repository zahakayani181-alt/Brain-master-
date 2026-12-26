import React from 'react';
import { X, Calendar, Coins, Lightbulb, Gift, Play, Check } from 'lucide-react';
import { SaveState } from '../../types/game';
import { getDailyChallengeLevelId, getDailyRewardForDay, getTodayStr } from '../../utils/storage';
import { getLevelById } from '../../data/levels';

interface Props {
  save: SaveState;
  onClose: () => void;
  onClaimDailyLogin: () => void;
  onStartDailyChallenge: (levelId: number) => void;
  onClaimBonusJar: () => void;
}

export const DailyModal: React.FC<Props> = ({
  save,
  onClose,
  onClaimDailyLogin,
  onStartDailyChallenge,
  onClaimBonusJar,
}) => {
  const dailyLevelId = getDailyChallengeLevelId();
  const dailyLevel = getLevelById(dailyLevelId);
  const canClaimJar = save.bonusJarLastClaim !== getTodayStr();

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-[360px] max-h-[88vh] bm-card rounded-[2rem] p-5 flex flex-col gap-4 animate-bm-pop bm-scroll">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-500" />
            <h2 className="font-display font-extrabold text-xl text-[var(--bm-ink)]">
              Daily Rewards
            </h2>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl hover:bg-black/5">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 7-Day Login Streak */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-bold text-[var(--bm-ink-muted)]">
            <span>7-Day Login Streak</span>
            <span className="font-mono-num text-amber-600">Day {save.dailyStreak} / 7</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => {
              const reward = getDailyRewardForDay(day);
              const isPast = day < save.dailyStreak || (day === save.dailyStreak && save.claimedDailyLogin);
              const isToday = day === save.dailyStreak && !save.claimedDailyLogin;
              return (
                <div
                  key={day}
                  className={`rounded-2xl p-2 flex flex-col items-center justify-center gap-0.5 text-center border-2 ${
                    day === 7 ? 'col-span-2' : ''
                  } ${
                    isPast
                      ? 'bg-emerald-50 border-emerald-300 opacity-85'
                      : isToday
                      ? 'bg-amber-50 border-amber-400 shadow-sm'
                      : 'bm-card-alt border-transparent opacity-70'
                  }`}
                >
                  <span className="text-[10px] font-bold text-[var(--bm-ink-muted)]">Day {day}</span>
                  <div className="flex items-center gap-0.5 text-xs font-mono-num font-bold text-amber-700">
                    <Coins className="w-3 h-3" /> {reward.coins}
                  </div>
                  {reward.hints > 0 && (
                    <div className="flex items-center gap-0.5 text-[10px] font-mono-num font-bold text-sky-600">
                      <Lightbulb className="w-2.5 h-2.5" /> +{reward.hints}
                    </div>
                  )}
                  {isPast && <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5" />}
                </div>
              );
            })}
          </div>
          <button
            type="button"
            disabled={save.claimedDailyLogin}
            onClick={onClaimDailyLogin}
            className="bm-btn-3d w-full h-11 rounded-2xl bg-amber-400 text-amber-950 font-display font-extrabold text-sm disabled:opacity-45"
          >
            {save.claimedDailyLogin ? 'Today’s Reward Claimed!' : 'Claim Daily Reward'}
          </button>
        </div>

        {/* Today's Daily Challenge */}
        <div className="p-3.5 rounded-2xl bm-card-alt flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-sm text-[var(--bm-ink)]">
              Today’s Tricky Challenge
            </span>
            <span className="text-[11px] font-mono-num font-bold text-emerald-600">+40 Coins · +1 Hint</span>
          </div>
          <p className="text-xs text-[var(--bm-ink-muted)]">
            {dailyLevel ? `Featured Puzzle: "${dailyLevel.title}"` : 'Fresh daily brain teaser'}
          </p>
          <button
            type="button"
            disabled={save.dailyChallengeDone}
            onClick={() => onStartDailyChallenge(dailyLevelId)}
            className="h-10 rounded-xl bg-[var(--bm-secondary)] text-white font-display font-bold text-sm flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            {save.dailyChallengeDone ? (
              <>
                <Check className="w-4 h-4" /> Completed Today
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" /> Play Daily Challenge
              </>
            )}
          </button>
        </div>

        {/* Free Daily Bonus Coin Jar */}
        <button
          type="button"
          disabled={!canClaimJar}
          onClick={onClaimBonusJar}
          className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bm-card active:scale-95 disabled:opacity-50"
        >
          <div className="flex items-center gap-2 text-left">
            <Gift className="w-5 h-5 text-rose-500" />
            <div>
              <div className="font-display font-bold text-xs text-[var(--bm-ink)]">Free Hint Jar</div>
              <div className="text-[10px] text-[var(--bm-ink-muted)]">+20 Coins & +1 Hint daily</div>
            </div>
          </div>
          <span className="text-xs font-bold text-rose-600">
            {canClaimJar ? 'Open' : 'Claimed'}
          </span>
        </button>
      </div>
    </div>
  );
};
