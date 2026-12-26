import React from 'react';
import {
  Play,
  Grid,
  Calendar,
  BarChart3,
  Settings,
  Volume2,
  VolumeX,
  Coins,
  Lightbulb,
  Star,
} from 'lucide-react';
import { SaveState } from '../../types/game';
import { getTotalStars } from '../../data/achievements';

interface Props {
  save: SaveState;
  onPlay: () => void;
  onLevels: () => void;
  onOpenDaily: () => void;
  onOpenStats: () => void;
  onOpenSettings: () => void;
  onToggleSound: () => void;
  hasClaimableDaily: boolean;
  hasClaimableAchievement: boolean;
}

export const MainMenu: React.FC<Props> = ({
  save,
  onPlay,
  onLevels,
  onOpenDaily,
  onOpenStats,
  onOpenSettings,
  onToggleSound,
  hasClaimableDaily,
  hasClaimableAchievement,
}) => {
  const stars = getTotalStars(save);
  const solvedCount = Object.values(save.levelProgress).filter((p) => p.solved).length;

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden safe-top safe-bottom px-5">
      {/* Illustrated Key Art Backdrop */}
      {save.activeTheme === 'sunny' && (
        <img
          src="/src/assets/images/menu_bg_sunny_1798322392694.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-90"
        />
      )}

      {/* Subtle Animated Floating Shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-6 -right-6 w-28 h-28 rounded-3xl bg-amber-300/20 rotate-12 animate-bm-float-slow" />
        <div className="absolute top-1/3 -left-8 w-24 h-24 rounded-full bg-sky-400/20 animate-bm-float" />
        <div className="absolute bottom-28 -right-4 w-20 h-20 rounded-2xl bg-rose-400/18 -rotate-12 animate-bm-float" />
      </div>

      {/* Top Minimal Perimeter Bar */}
      <div className="relative z-10 flex items-center justify-between pt-2">
        <div className="flex items-center gap-3 text-xs font-bold font-mono-num text-[var(--bm-ink)]">
          <span className="flex items-center gap-1 bm-card px-2.5 py-1.5 rounded-xl">
            <Coins className="w-3.5 h-3.5 text-amber-500" />
            {save.coins}
          </span>
          <span className="flex items-center gap-1 bm-card px-2.5 py-1.5 rounded-xl">
            <Lightbulb className="w-3.5 h-3.5 text-sky-500" />
            {save.hints}
          </span>
          <span className="flex items-center gap-1 bm-card px-2.5 py-1.5 rounded-xl">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            {stars}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={save.soundOn ? 'Mute sound' : 'Unmute sound'}
          className="w-10 h-10 rounded-xl bm-card flex items-center justify-center text-[var(--bm-ink)] active:scale-95 transition-transform"
        >
          {save.soundOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-rose-500" />}
        </button>
      </div>

      {/* Center Hero: Cartoon Brain Mascot + Bespoke SVG Title Lockup */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto gap-2 py-2">
        <div className="relative w-44 h-44 flex items-center justify-center animate-bm-float">
          <div className="absolute inset-4 rounded-full bg-white/75 blur-xl" />
          <div className="relative w-40 h-40 rounded-[2.2rem] bg-[#faf8f2] border-2 border-white shadow-xl overflow-hidden flex items-center justify-center">
            <img
              src="/src/assets/images/mascot_brain_happy_1798322392280.jpg"
              alt="Brain Master mascot"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain scale-110"
            />
          </div>
        </div>

        {/* Bespoke Title Lockup */}
        <div className="flex flex-col items-center text-center mt-1">
          <h1
            className="font-display font-extrabold text-[40px] leading-[0.95] tracking-tight text-[var(--bm-ink)]"
            style={{ textShadow: '0 3px 0 rgba(255,255,255,0.85)' }}
          >
            BRAIN
            <span className="block text-[var(--bm-primary)]">MASTER</span>
          </h1>
          <p className="mt-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--bm-ink-muted)]">
            Tricky Puzzle Challenge
          </p>
        </div>

        {/* Quiet inline progress */}
        <div className="mt-1 text-xs font-semibold text-[var(--bm-ink-muted)] font-mono-num">
          Level {save.unlockedLevel} of 100 · {solvedCount} Solved
        </div>
      </div>

      {/* Bottom Action Controls */}
      <div className="relative z-10 flex flex-col gap-3 pb-3">
        {/* Primary PLAY Button */}
        <button
          type="button"
          onClick={onPlay}
          className="bm-btn-3d w-full h-14 rounded-2xl text-white font-display font-extrabold text-xl tracking-wide flex items-center justify-center gap-2.5 shadow-lg cursor-pointer"
          style={{
            background: 'linear-gradient(180deg, var(--bm-primary) 0%, var(--bm-primary-deep) 100%)',
            boxShadow: '0 6px 0 rgba(159, 18, 57, 0.35), 0 12px 24px rgba(255, 90, 95, 0.35)',
          }}
        >
          <Play className="w-6 h-6 fill-white" />
          <span>PLAY</span>
        </button>

        {/* Secondary Action Grid */}
        <div className="grid grid-cols-4 gap-2">
          <button
            type="button"
            onClick={onLevels}
            className="bm-btn-3d bm-card rounded-2xl py-2.5 flex flex-col items-center justify-center gap-1 text-[var(--bm-ink)] active:scale-95"
          >
            <Grid className="w-5 h-5 text-[var(--bm-secondary)]" />
            <span className="text-[11px] font-bold">Levels</span>
          </button>

          <button
            type="button"
            onClick={onOpenDaily}
            className="relative bm-btn-3d bm-card rounded-2xl py-2.5 flex flex-col items-center justify-center gap-1 text-[var(--bm-ink)] active:scale-95"
          >
            {hasClaimableDaily && (
              <span className="absolute top-1.5 right-2 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
            )}
            <Calendar className="w-5 h-5 text-amber-500" />
            <span className="text-[11px] font-bold">Daily</span>
          </button>

          <button
            type="button"
            onClick={onOpenStats}
            className="relative bm-btn-3d bm-card rounded-2xl py-2.5 flex flex-col items-center justify-center gap-1 text-[var(--bm-ink)] active:scale-95"
          >
            {hasClaimableAchievement && (
              <span className="absolute top-1.5 right-2 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
            )}
            <BarChart3 className="w-5 h-5 text-emerald-500" />
            <span className="text-[11px] font-bold">Stats</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="bm-btn-3d bm-card rounded-2xl py-2.5 flex flex-col items-center justify-center gap-1 text-[var(--bm-ink)] active:scale-95"
          >
            <Settings className="w-5 h-5 text-slate-500" />
            <span className="text-[11px] font-bold">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};
