import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Heart,
  Lightbulb,
  RotateCcw,
  Coins,
  Star,
  ChevronRight,
  SkipForward,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  LevelDefinition,
  MascotMood,
  PUZZLE_TYPE_META,
  SaveState,
} from '../../types/game';
import { soundEngine } from '../../audio/soundEngine';
import { MascotBadge } from '../MascotBadge';
import { ConfettiBurst } from '../ConfettiBurst';
import { HiddenObjectEngine } from '../engines/HiddenObjectEngine';
import { SpotDiffEngine } from '../engines/SpotDiffEngine';
import { MathLogicEngine } from '../engines/MathLogicEngine';
import { DragEngine } from '../engines/DragEngine';
import { RopeEngine } from '../engines/RopeEngine';
import { EscapeEngine } from '../engines/EscapeEngine';
import { MemoryEngine } from '../engines/MemoryEngine';
import { TrickyEngine } from '../engines/TrickyEngine';

interface Props {
  level: LevelDefinition;
  isDaily?: boolean;
  save: SaveState;
  hasNextLevel: boolean;
  onBack: () => void;
  onUseHint: () => boolean;
  onComplete: (result: {
    stars: number;
    coinsEarned: number;
    hintsUsed: number;
    timeSec: number;
    firstTry: boolean;
    failedOnce: boolean;
  }) => void;
  onNextLevel: () => void;
  onBuyHintWithCoins: () => boolean;
}

export const GameView: React.FC<Props> = ({
  level,
  isDaily,
  save,
  hasNextLevel,
  onBack,
  onUseHint,
  onComplete,
  onNextLevel,
  onBuyHintWithCoins,
}) => {
  const [attemptsLeft, setAttemptsLeft] = useState(level.maxAttempts);
  const [hintLevel, setHintLevel] = useState(0); // 0, 1, 2
  const [hintOpen, setHintOpen] = useState(false);
  const [mood, setMood] = useState<MascotMood>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [status, setStatus] = useState<'playing' | 'won' | 'gameover'>('playing');
  const [startTime, setStartTime] = useState(() => Date.now());
  const [totalFails, setTotalFails] = useState(0);
  const [winSummary, setWinSummary] = useState<{ stars: number; coins: number } | null>(null);

  // Reset local state whenever level changes
  useEffect(() => {
    setAttemptsLeft(level.maxAttempts);
    setHintLevel(0);
    setHintOpen(false);
    setMood('idle');
    setFeedback(null);
    setStatus('playing');
    setStartTime(Date.now());
    setWinSummary(null);
    setTotalFails(0);
    setResetKey((k) => k + 1);
  }, [level.id, level.maxAttempts]);

  const showToast = (msg: string, duration = 2100) => {
    setFeedback(msg);
    setTimeout(() => {
      setFeedback((cur) => (cur === msg ? null : cur));
    }, duration);
  };

  const handleWrong = (msg?: string) => {
    if (status !== 'playing') return;
    soundEngine.playWrong();
    setMood('oops');
    setShakeKey((k) => k + 1);
    setTotalFails((f) => f + 1);
    if (msg) showToast(msg);

    setAttemptsLeft((prev) => {
      const next = prev - 1;
      if (next <= 0) {
        soundEngine.playGameOver();
        setStatus('gameover');
        return 0;
      }
      setTimeout(() => setMood('thinking'), 900);
      return next;
    });
  };

  const handleWin = () => {
    if (status !== 'playing') return;
    soundEngine.playVictory();
    setMood('victory');
    const timeSec = Math.max(1, Math.round((Date.now() - startTime) / 1000));
    const mistakes = level.maxAttempts - attemptsLeft;
    const stars = mistakes === 0 && hintLevel === 0 ? 3 : mistakes <= 1 && hintLevel <= 1 ? 2 : 1;
    const bonusDaily = isDaily ? 40 : 0;
    const starBonus = stars === 3 ? 15 : stars === 2 ? 5 : 0;
    const coinsEarned = level.coinReward + starBonus + bonusDaily;

    setWinSummary({ stars, coins: coinsEarned });
    setStatus('won');

    onComplete({
      stars,
      coinsEarned,
      hintsUsed: hintLevel,
      timeSec,
      firstTry: totalFails === 0,
      failedOnce: totalFails > 0,
    });
  };

  const handleHintClick = () => {
    if (hintLevel >= 2) {
      setHintOpen(true);
      soundEngine.playHint();
      return;
    }
    if (onUseHint()) {
      const next = hintLevel + 1;
      setHintLevel(next);
      setHintOpen(true);
      setMood('hint');
      soundEngine.playHint();
    } else {
      showToast('No hints left! Buy one for 35 coins or complete a Daily Reward.');
    }
  };

  const handleRetry = () => {
    soundEngine.playClick();
    setAttemptsLeft(level.maxAttempts);
    setMood('idle');
    setStatus('playing');
    setFeedback(null);
    setResetKey((k) => k + 1);
  };

  const handleSkipLevel = () => {
    if (save.coins < 50) {
      showToast('Need 50 coins to reveal & skip this level.');
      return;
    }
    soundEngine.playUnlock();
    onComplete({
      stars: 1,
      coinsEarned: -50,
      hintsUsed: 2,
      timeSec: 30,
      firstTry: false,
      failedOnce: true,
    });
    if (hasNextLevel) onNextLevel();
    else onBack();
  };

  const meta = PUZZLE_TYPE_META[level.type];

  // Special interactive prompt for 'tap-title' tricky levels
  const renderPrompt = () => {
    if (
      level.config.kind === 'tricky' &&
      level.config.mode === 'tap-title' &&
      level.config.promptHighlight
    ) {
      const word = level.config.promptHighlight;
      const parts = level.prompt.split(word);
      if (parts.length >= 2) {
        return (
          <p className="font-display font-bold text-[17px] leading-snug text-[var(--bm-ink)]">
            {parts[0]}
            <button
              type="button"
              onClick={() => {
                soundEngine.playCorrect();
                handleWin();
              }}
              className="inline font-extrabold text-[var(--bm-ink)] px-0.5 rounded hover:bg-amber-200/60 active:scale-95 transition-transform cursor-pointer"
            >
              {word}
            </button>
            {parts.slice(1).join(word)}
          </p>
        );
      }
    }
    return (
      <p className="font-display font-bold text-[17px] leading-snug text-[var(--bm-ink)]">
        {level.prompt}
      </p>
    );
  };

  const renderEngine = () => {
    const key = `${level.id}-${resetKey}`;
    switch (level.config.kind) {
      case 'hidden':
        return <HiddenObjectEngine key={key} config={level.config} hintLevel={hintLevel} onWin={handleWin} onWrong={handleWrong} />;
      case 'diff':
        return <SpotDiffEngine key={key} config={level.config} hintLevel={hintLevel} onWin={handleWin} onWrong={handleWrong} />;
      case 'math':
      case 'logic':
      case 'riddle':
        return <MathLogicEngine key={key} config={level.config} hintLevel={hintLevel} onWin={handleWin} onWrong={handleWrong} />;
      case 'drag':
        return <DragEngine key={key} config={level.config} hintLevel={hintLevel} onWin={handleWin} onWrong={handleWrong} />;
      case 'rope':
        return <RopeEngine key={key} config={level.config} hintLevel={hintLevel} onWin={handleWin} onWrong={handleWrong} />;
      case 'escape':
        return <EscapeEngine key={key} config={level.config} hintLevel={hintLevel} onWin={handleWin} onWrong={handleWrong} />;
      case 'memory':
        return <MemoryEngine key={key} config={level.config} hintLevel={hintLevel} onWin={handleWin} onWrong={handleWrong} />;
      case 'tricky':
        return <TrickyEngine key={key} config={level.config} hintLevel={hintLevel} onWin={handleWin} onWrong={handleWrong} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col safe-top safe-bottom">
      <ConfettiBurst active={status === 'won'} />

      {/* Top HUD Bar */}
      <div className="flex items-center justify-between px-3.5 py-2.5 shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-xl bm-card flex items-center justify-center text-[var(--bm-ink)] active:scale-95"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center leading-tight">
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <span className="font-display font-extrabold text-sm text-[var(--bm-ink)]">
              {isDaily ? 'Daily Challenge' : `Level ${level.displayNumber}`}
            </span>
            <span className="text-[var(--bm-ink-muted)]">·</span>
            <span style={{ color: meta.color }}>{meta.short}</span>
          </div>
          <div className="flex items-center gap-0.5 mt-0.5">
            {Array.from({ length: level.maxAttempts }).map((_, i) => (
              <Heart
                key={i}
                className={`w-3.5 h-3.5 transition-all ${
                  i < attemptsLeft ? 'text-rose-500 fill-rose-500 scale-100' : 'text-slate-300 scale-75'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 bm-card px-2.5 py-1.5 rounded-xl font-mono-num text-xs font-bold text-[var(--bm-ink)]">
          <Coins className="w-3.5 h-3.5 text-amber-500" />
          <span>{save.coins}</span>
        </div>
      </div>

      {/* Prompt Banner with Mini Brain Mascot */}
      <div className="px-4 pb-2 shrink-0 flex items-center gap-2.5">
        <MascotBadge mood={mood} size={46} />
        <div className="flex-1 min-w-0">
          {renderPrompt()}
        </div>
      </div>

      {/* Live Inline Feedback Toast */}
      {feedback && (
        <div className="px-4 pb-1.5 shrink-0 animate-bm-pop">
          <div className="px-3 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-bold text-center shadow-sm">
            {feedback}
          </div>
        </div>
      )}

      {/* Main Interactive Puzzle Stage */}
      <div
        key={shakeKey}
        className={`flex-1 flex flex-col items-center justify-center px-3.5 py-1 min-h-0 overflow-hidden ${
          shakeKey > 0 && mood === 'oops' ? 'animate-bm-shake' : ''
        }`}
      >
        {renderEngine()}
      </div>

      {/* Bottom Compact Action Toolbar */}
      <div className="px-4 py-2.5 shrink-0 flex items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setResetKey((k) => k + 1);
            setFeedback(null);
          }}
          className="h-11 px-4 rounded-xl bm-card flex items-center gap-1.5 text-xs font-bold text-[var(--bm-ink)] active:scale-95"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>

        <button
          type="button"
          onClick={handleHintClick}
          className="flex-1 h-11 px-4 rounded-xl bg-amber-400 text-amber-950 font-display font-extrabold text-sm flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
        >
          <Lightbulb className="w-4 h-4 fill-amber-100" />
          <span>Hint</span>
          <span className="font-mono-num text-xs bg-amber-950/15 px-1.5 py-0.5 rounded-md">
            {save.hints}
          </span>
        </button>

        {totalFails >= 3 && !isDaily && (
          <button
            type="button"
            onClick={handleSkipLevel}
            className="h-11 px-3 rounded-xl bm-card flex items-center gap-1 text-xs font-bold text-[var(--bm-secondary)] active:scale-95"
            title="Skip for 50 coins"
          >
            <SkipForward className="w-4 h-4" />
            <span className="font-mono-num">50</span>
          </button>
        )}
      </div>

      {/* Hint Drawer Overlay */}
      {hintOpen && (
        <div className="absolute inset-0 bg-black/45 flex items-end justify-center p-4 z-40">
          <div className="w-full max-w-[360px] bm-card rounded-3xl p-5 flex flex-col gap-3 animate-bm-pop">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" />
                <h3 className="font-display font-extrabold text-lg text-[var(--bm-ink)]">
                  Smart Hint ({hintLevel}/2)
                </h3>
              </div>
              <button type="button" onClick={() => setHintOpen(false)} className="p-1.5 rounded-lg hover:bg-black/5">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-sm text-amber-950 font-medium">
              {level.hints[0]}
            </div>

            {hintLevel >= 2 ? (
              <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-sm text-sky-950 font-medium">
                <strong>Extra Clue:</strong> {level.hints[1]}
              </div>
            ) : (
              <button
                type="button"
                onClick={handleHintClick}
                className="h-11 rounded-xl bg-[var(--bm-secondary)] text-white font-display font-bold text-sm active:scale-95"
              >
                Reveal Stronger Clue (1 Hint)
              </button>
            )}

            {save.hints === 0 && (
              <button
                type="button"
                onClick={() => {
                  if (onBuyHintWithCoins()) {
                    soundEngine.playCoin();
                  } else {
                    showToast('Need 35 coins to buy a hint!');
                  }
                }}
                className="h-10 rounded-xl bm-card-alt text-xs font-bold text-[var(--bm-ink)] flex items-center justify-center gap-1.5 active:scale-95"
              >
                <Coins className="w-3.5 h-3.5 text-amber-500" />
                Buy 1 Hint (35 Coins)
              </button>
            )}
          </div>
        </div>
      )}

      {/* VICTORY MODAL */}
      {status === 'won' && winSummary && (
        <div className="absolute inset-0 bg-black/55 flex items-center justify-center p-5 z-50">
          <div className="w-full max-w-[340px] bm-card rounded-[2rem] p-6 flex flex-col items-center text-center gap-3 animate-bm-pop">
            <div className="w-24 h-24 rounded-full bg-amber-50 border-2 border-amber-200 overflow-hidden flex items-center justify-center shadow-md -mt-12">
              <img
                src="/src/assets/images/badge_trophy_gold_1798322392678.jpg"
                alt="Victory Trophy"
                referrerPolicy="no-referrer"
                className="w-20 h-20 object-contain"
              />
            </div>

            <h2 className="font-display font-extrabold text-2xl text-[var(--bm-ink)]">
              Level Clear!
            </h2>

            {/* Popping Stars */}
            <div className="flex items-center gap-2 my-1">
              {[1, 2, 3].map((s, i) => (
                <Star
                  key={s}
                  className={`w-10 h-10 ${
                    s <= winSummary.stars
                      ? 'text-amber-400 fill-amber-400 animate-bm-star-pop drop-shadow'
                      : 'text-slate-300'
                  }`}
                  style={{ animationDelay: `${i * 120}ms` }}
                />
              ))}
            </div>

            <p className="text-sm text-[var(--bm-ink-muted)] leading-relaxed">
              {level.solutionText}
            </p>

            {/* Rewards row */}
            <div className="flex items-center gap-4 py-2 px-4 rounded-2xl bg-[var(--bm-surface-alt)] font-mono-num font-bold text-sm">
              <span className="flex items-center gap-1 text-amber-600">
                <Coins className="w-4 h-4" /> +{winSummary.coins}
              </span>
              {isDaily && (
                <span className="flex items-center gap-1 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" /> +1 Hint
                </span>
              )}
            </div>

            <div className="w-full flex flex-col gap-2 mt-1">
              {hasNextLevel && !isDaily ? (
                <button
                  type="button"
                  onClick={onNextLevel}
                  className="bm-btn-3d w-full h-12 rounded-2xl bg-[var(--bm-success)] text-white font-display font-extrabold text-lg flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Next Level</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBack}
                  className="bm-btn-3d w-full h-12 rounded-2xl bg-[var(--bm-secondary)] text-white font-display font-extrabold text-lg"
                >
                  Back to Menu
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* GAME OVER MODAL */}
      {status === 'gameover' && (
        <div className="absolute inset-0 bg-black/55 flex items-center justify-center p-5 z-50">
          <div className="w-full max-w-[330px] bm-card rounded-[2rem] p-6 flex flex-col items-center text-center gap-3 animate-bm-pop">
            <MascotBadge mood="oops" size={76} />
            <h2 className="font-display font-extrabold text-2xl text-[var(--bm-ink)]">
              Out of Attempts!
            </h2>
            <p className="text-xs font-medium text-[var(--bm-ink-muted)] leading-relaxed">
              Here is a free nudge: <strong className="text-[var(--bm-ink)]">{level.hints[0]}</strong>
            </p>
            <div className="w-full flex flex-col gap-2 mt-1">
              <button
                type="button"
                onClick={handleRetry}
                className="bm-btn-3d w-full h-12 rounded-2xl bg-[var(--bm-primary)] text-white font-display font-extrabold text-lg flex items-center justify-center gap-2 shadow-md"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Retry Level</span>
              </button>
              <button
                type="button"
                onClick={onBack}
                className="w-full h-10 rounded-xl bm-card-alt text-xs font-bold text-[var(--bm-ink)]"
              >
                Back to Levels
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
