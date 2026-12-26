import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MemoryConfig } from '../../types/game';
import { IconArt } from '../IconArt';
import { soundEngine } from '../../audio/soundEngine';

interface Props {
  config: MemoryConfig;
  hintLevel: number;
  onWin: () => void;
  onWrong: (msg?: string) => void;
}

export const MemoryEngine: React.FC<Props> = ({ config, hintLevel, onWin, onWrong }) => {
  // Deterministic deck shuffle per mount
  const pairsDeck = useMemo(() => {
    const raw = [...config.icons, ...config.icons];
    // simple Fisher-Yates
    const arr = raw.map((icon, i) => ({ id: i, icon }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + 3) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [config.icons]);

  const orderMap = useMemo(() => {
    const count = config.orderCount ?? 4;
    const indices = config.icons.map((_, i) => i);
    const chosen: number[] = [];
    let seed = config.icons.length * 13 + count;
    while (chosen.length < count && indices.length > 0) {
      seed = (seed * 31 + 7) % 1000;
      const pick = seed % indices.length;
      chosen.push(indices.splice(pick, 1)[0]);
    }
    return chosen;
  }, [config.icons, config.orderCount]);

  const [phase, setPhase] = useState<'study' | 'play'>('study');
  const [countdown, setCountdown] = useState(config.studySeconds);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [activeLit, setActiveLit] = useState<number | null>(null);
  const [seqInput, setSeqInput] = useState<number[]>([]);
  const [orderProgress, setOrderProgress] = useState<number[]>([]);

  // Countdown for study phase (pairs, vanish, order)
  useEffect(() => {
    if (config.mode === 'sequence') {
      playSequenceDemo();
      return;
    }
    setPhase('study');
    setCountdown(config.studySeconds);
    const timer = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPhase('play');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config]);

  const playSequenceDemo = () => {
    const steps = config.sequenceSteps ?? [0, 1, 2];
    setPhase('study');
    setSeqInput([]);
    steps.forEach((padIdx, i) => {
      setTimeout(() => {
        setActiveLit(padIdx);
        soundEngine.playPop();
      }, 450 + i * 620);
      setTimeout(() => {
        setActiveLit(null);
      }, 860 + i * 620);
    });
    setTimeout(() => {
      setPhase('play');
    }, 650 + steps.length * 620);
  };

  const handlePairClick = (idx: number) => {
    if (phase !== 'play' || matched.includes(idx) || flipped.includes(idx) || flipped.length >= 2) return;
    soundEngine.playFlip();
    const next = [...flipped, idx];
    setFlipped(next);
    if (next.length === 2) {
      const [a, b] = next;
      if (pairsDeck[a].icon === pairsDeck[b].icon) {
        soundEngine.playCorrect();
        const nextMatch = [...matched, a, b];
        setMatched(nextMatch);
        setFlipped([]);
        if (nextMatch.length >= pairsDeck.length) {
          setTimeout(() => onWin(), 400);
        }
      } else {
        setTimeout(() => {
          setFlipped([]);
          onWrong('Not a match! Try to remember where each toy hides.');
        }, 580);
      }
    }
  };

  const handleSeqClick = (idx: number) => {
    if (phase !== 'play') return;
    const steps = config.sequenceSteps ?? [];
    soundEngine.playPop();
    setActiveLit(idx);
    setTimeout(() => setActiveLit(null), 220);

    const expected = steps[seqInput.length];
    if (idx === expected) {
      const next = [...seqInput, idx];
      setSeqInput(next);
      if (next.length >= steps.length) {
        soundEngine.playCorrect();
        setTimeout(() => onWin(), 360);
      }
    } else {
      setSeqInput([]);
      onWrong('Wrong light! Watch the replay and try again.');
    }
  };

  const handleVanishPick = (icon: string) => {
    const vanished = config.icons[config.vanishIndex ?? 0];
    if (icon === vanished) {
      soundEngine.playCorrect();
      setTimeout(() => onWin(), 300);
    } else {
      onWrong('That item is still there! Look closer.');
    }
  };

  const handleOrderClick = (idx: number) => {
    if (phase !== 'play' || orderProgress.includes(idx)) return;
    const expectedIdx = orderMap[orderProgress.length];
    if (idx === expectedIdx) {
      soundEngine.playCorrect();
      const next = [...orderProgress, idx];
      setOrderProgress(next);
      if (next.length >= orderMap.length) {
        setTimeout(() => onWin(), 360);
      }
    } else {
      setOrderProgress([]);
      onWrong('Wrong order! Remember the numbered sequence.');
    }
  };

  return (
    <div className="flex flex-col w-full h-full items-center justify-center gap-3.5 px-1">
      {/* Status Banner */}
      <div className="flex items-center gap-3 text-xs font-bold text-[var(--bm-ink)] font-mono-num">
        {phase === 'study' ? (
          <span className="text-amber-600">
            {config.mode === 'sequence' ? 'Watch the lights...' : `Memorize! ${countdown}s`}
          </span>
        ) : (
          <span className="text-emerald-600">
            {config.mode === 'pairs' && `Matched ${matched.length / 2} / ${config.icons.length}`}
            {config.mode === 'sequence' && `Step ${seqInput.length} / ${config.sequenceSteps?.length ?? 0}`}
            {config.mode === 'vanish' && 'Which item vanished?'}
            {config.mode === 'order' && `Tap #${orderProgress.length + 1} of ${orderMap.length}`}
          </span>
        )}
        {config.mode === 'sequence' && phase === 'play' && (
          <button
            type="button"
            onClick={playSequenceDemo}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bm-card text-[11px] font-bold active:scale-95"
          >
            <RotateCcw className="w-3 h-3" /> Replay
          </button>
        )}
      </div>

      {/* Mode: PAIRS */}
      {config.mode === 'pairs' && (
        <div
          className="w-full max-w-[340px] grid gap-2.5"
          style={{ gridTemplateColumns: `repeat(${config.gridCols}, minmax(0, 1fr))` }}
        >
          {pairsDeck.map((card, idx) => {
            const revealed = phase === 'study' || flipped.includes(idx) || matched.includes(idx);
            const isMatched = matched.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handlePairClick(idx)}
                className={`aspect-square rounded-2xl flex items-center justify-center transition-all duration-200 active:scale-95 ${
                  revealed
                    ? isMatched
                      ? 'bg-emerald-50 border-2 border-emerald-400'
                      : 'bm-card border-2 border-sky-300'
                    : 'bg-[var(--bm-secondary)] text-white shadow-md'
                }`}
              >
                {revealed ? (
                  <IconArt name={card.icon} size={44} />
                ) : (
                  <span className="font-display font-extrabold text-2xl">?</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Mode: SEQUENCE (Simon) */}
      {config.mode === 'sequence' && (
        <div className="w-full max-w-[290px] grid grid-cols-2 gap-3.5">
          {config.icons.map((icon, idx) => {
            const baseColor = config.colors?.[idx] ?? '#3b82f6';
            const isLit = activeLit === idx;
            const hintNext = hintLevel >= 2 && phase === 'play' && config.sequenceSteps?.[seqInput.length] === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSeqClick(idx)}
                className={`aspect-square rounded-3xl flex items-center justify-center border-4 transition-all duration-150 active:scale-95 ${
                  isLit ? 'scale-105 brightness-125 shadow-xl border-white' : 'opacity-85 border-black/15'
                } ${hintNext ? 'ring-4 ring-amber-400' : ''}`}
                style={{ backgroundColor: baseColor }}
              >
                <IconArt name={icon} size={52} />
              </button>
            );
          })}
        </div>
      )}

      {/* Mode: VANISH */}
      {config.mode === 'vanish' && (
        <>
          <div
            className="w-full max-w-[340px] grid gap-2.5"
            style={{ gridTemplateColumns: `repeat(${config.gridCols}, minmax(0, 1fr))` }}
          >
            {config.icons.map((icon, idx) => {
              const gone = phase === 'play' && idx === (config.vanishIndex ?? 0);
              return (
                <div
                  key={idx}
                  className="aspect-square rounded-2xl bm-card flex items-center justify-center"
                >
                  {gone ? (
                    <span className="font-display font-extrabold text-2xl text-amber-500">?</span>
                  ) : (
                    <IconArt name={icon} size={42} />
                  )}
                </div>
              );
            })}
          </div>
          {phase === 'play' && (
            <div className="w-full max-w-[340px] grid grid-cols-3 gap-2 pt-2">
              {config.icons.slice(0, 6).map((icon, i) => {
                const isAnswer = icon === config.icons[config.vanishIndex ?? 0];
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleVanishPick(icon)}
                    className={`py-2 px-2 rounded-xl bm-card flex items-center justify-center active:scale-95 ${
                      hintLevel >= 2 && isAnswer ? 'ring-4 ring-amber-400' : ''
                    }`}
                  >
                    <IconArt name={icon} size={34} />
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Mode: ORDER */}
      {config.mode === 'order' && (
        <div
          className="w-full max-w-[330px] grid gap-2.5"
          style={{ gridTemplateColumns: `repeat(${config.gridCols}, minmax(0, 1fr))` }}
        >
          {config.icons.map((icon, idx) => {
            const orderPos = orderMap.indexOf(idx);
            const found = orderProgress.includes(idx);
            const showNum = phase === 'study' && orderPos >= 0;
            const hintNext = hintLevel >= 2 && phase === 'play' && orderMap[orderProgress.length] === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleOrderClick(idx)}
                className={`relative aspect-square rounded-2xl flex items-center justify-center transition-all active:scale-95 ${
                  found
                    ? 'bg-emerald-100 border-2 border-emerald-400'
                    : showNum
                    ? 'bg-amber-100 border-2 border-amber-400'
                    : 'bm-card'
                } ${hintNext ? 'ring-4 ring-amber-400' : ''}`}
              >
                {showNum || found ? (
                  <span className="font-display font-extrabold text-3xl text-slate-900">
                    {orderPos + 1}
                  </span>
                ) : (
                  <IconArt name={icon} size={42} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
