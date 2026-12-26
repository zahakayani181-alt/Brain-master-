import React, { useEffect, useRef, useState } from 'react';
import { TrickyConfig } from '../../types/game';
import { IconArt } from '../IconArt';
import { soundEngine } from '../../audio/soundEngine';

interface Props {
  config: TrickyConfig;
  hintLevel: number;
  onWin: () => void;
  onWrong: (msg?: string) => void;
}

export const TrickyEngine: React.FC<Props> = ({ config, hintLevel, onWin, onWrong }) => {
  // 1. dont-touch timer
  const [waitLeft, setWaitLeft] = useState(config.durationSec ?? 4);

  // 2. multi-tap crack
  const [taps, setTaps] = useState(0);

  // 3. catch-moving
  const [mover, setMover] = useState({ x: 50, y: 46 });

  // 4. wipe-clean
  const [wipedPct, setWipedPct] = useState(0);
  const [wipeTiles, setWipeTiles] = useState<boolean[]>(() => Array(25).fill(false));

  // 5. dark-switch
  const [lightsOff, setLightsOff] = useState(false);

  // 6. hold-charge
  const [charge, setCharge] = useState(0);
  const chargeRef = useRef<number | null>(null);

  // 7. drag-prompt
  const [coverPos, setCoverPos] = useState({ x: 50, y: 50 });
  const [draggingCover, setDraggingCover] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // 8. dodge-button
  const [dodgePos, setDodgePos] = useState({ x: 50, y: 34 });

  // Effect: dont-touch countdown
  useEffect(() => {
    if (config.mode !== 'dont-touch') return;
    setWaitLeft(config.durationSec ?? 4);
    const id = window.setInterval(() => {
      setWaitLeft((prev) => {
        if (prev <= 0.1) {
          clearInterval(id);
          soundEngine.playCorrect();
          onWin();
          return 0;
        }
        return Math.max(0, +(prev - 0.1).toFixed(1));
      });
    }, 100);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.mode, config.durationSec]);

  // Effect: catch-moving
  useEffect(() => {
    if (config.mode !== 'catch-moving') return;
    const id = window.setInterval(() => {
      setMover({
        x: 18 + Math.random() * 64,
        y: 20 + Math.random() * 60,
      });
    }, 820);
    return () => clearInterval(id);
  }, [config.mode]);

  // Cleanup hold interval
  useEffect(() => {
    return () => {
      if (chargeRef.current) clearInterval(chargeRef.current);
    };
  }, []);

  const startHold = () => {
    if (chargeRef.current) return;
    const msTotal = (config.durationSec ?? 2.5) * 1000;
    const step = 40;
    chargeRef.current = window.setInterval(() => {
      setCharge((prev) => {
        const next = Math.min(100, prev + (step / msTotal) * 100);
        if (next >= 100) {
          if (chargeRef.current) clearInterval(chargeRef.current);
          chargeRef.current = null;
          soundEngine.playCorrect();
          setTimeout(() => onWin(), 250);
        }
        return next;
      });
    }, step);
  };

  const stopHold = () => {
    if (chargeRef.current) {
      clearInterval(chargeRef.current);
      chargeRef.current = null;
    }
    if (charge < 100) {
      setCharge(0);
    }
  };

  const wipeIndex = (i: number) => {
    if (wipeTiles[i]) return;
    setWipeTiles((prev) => {
      const next = [...prev];
      next[i] = true;
      const done = next.filter(Boolean).length;
      setWipedPct(Math.round((done / next.length) * 100));
      return next;
    });
  };

  const handleCoverMove = (e: React.PointerEvent) => {
    if (!draggingCover || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setCoverPos({
      x: Math.min(95, Math.max(5, ((e.clientX - rect.left) / rect.width) * 100)),
      y: Math.min(95, Math.max(5, ((e.clientY - rect.top) / rect.height) * 100)),
    });
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={config.mode === 'drag-prompt' ? handleCoverMove : undefined}
      onPointerUp={config.mode === 'drag-prompt' ? () => setDraggingCover(false) : undefined}
      className="relative w-full max-w-[360px] aspect-[4/4.2] rounded-3xl overflow-hidden border-2 border-black/10 shadow-inner flex flex-col items-center justify-center p-4 touch-stage"
      style={{ background: lightsOff ? '#0f172a' : config.bg }}
    >
      {/* 1. DON'T TOUCH */}
      {config.mode === 'dont-touch' && (
        <div className="flex flex-col items-center gap-5">
          <div className="font-mono-num font-extrabold text-4xl text-rose-600">
            {waitLeft.toFixed(1)}s
          </div>
          <button
            type="button"
            onClick={() => {
              setWaitLeft(config.durationSec ?? 4);
              onWrong('I said DO NOT tap it! Starting timer again.');
            }}
            className="w-36 h-36 rounded-full bg-rose-500 border-b-8 border-rose-700 text-white font-display font-extrabold text-xl shadow-xl active:translate-y-1 flex flex-col items-center justify-center gap-1"
          >
            <IconArt name={config.targetIcon} size={46} />
            <span className="text-xs tracking-wider">{config.targetLabel}</span>
          </button>
          <p className="text-xs font-semibold text-rose-900/75 text-center">
            {hintLevel >= 1 ? 'Just keep your hands off the screen!' : 'Can you resist the temptation?'}
          </p>
        </div>
      )}

      {/* 2. TAP-TITLE (decoys inside stage; real target rendered as clickable highlight above!) */}
      {config.mode === 'tap-title' && (
        <div className="w-full h-full relative flex flex-col items-center justify-center">
          {(config.props ?? []).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onWrong('Decoy! Read the prompt sentence above very carefully.')}
              className="absolute active:scale-90 transition-transform"
              style={{ left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%, -50%)' }}
            >
              <IconArt name={p.icon} size={p.size} color={p.color} />
            </button>
          ))}
          <span className="mt-48 text-xs font-semibold text-slate-600 text-center px-3">
            {hintLevel >= 1
              ? `Try tapping "${config.promptHighlight}" in the question text above!`
              : 'Look carefully outside the box...'}
          </span>
        </div>
      )}

      {/* 3. MULTI-TAP */}
      {config.mode === 'multi-tap' && (
        <div className="flex flex-col items-center gap-4">
          <div className="w-48 h-3 rounded-full bg-black/15 overflow-hidden">
            <div
              className="h-full bg-amber-500 transition-all duration-150"
              style={{ width: `${Math.min(100, (taps / (config.tapCount ?? 5)) * 100)}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              const next = taps + 1;
              setTaps(next);
              if (next >= (config.tapCount ?? 5)) {
                soundEngine.playCorrect();
                setTimeout(() => onWin(), 280);
              }
            }}
            className="active:scale-90 transition-transform"
            style={{ transform: `rotate(${taps % 2 === 0 ? -4 : 4}deg) scale(${1 + taps * 0.03})` }}
          >
            <IconArt name={config.targetIcon} size={118} />
          </button>
          <span className="font-mono-num text-sm font-bold text-slate-700">
            {taps} / {config.tapCount ?? 5} taps
          </span>
        </div>
      )}

      {/* 4. CATCH MOVING */}
      {config.mode === 'catch-moving' && (
        <div className="w-full h-full relative">
          <button
            type="button"
            onClick={() => {
              soundEngine.playCorrect();
              onWin();
            }}
            className="absolute active:scale-90 flex flex-col items-center"
            style={{
              left: `${mover.x}%`,
              top: `${mover.y}%`,
              transform: 'translate(-50%, -50%)',
              transition: 'left 700ms ease-in-out, top 700ms ease-in-out',
            }}
          >
            <IconArt name={config.targetIcon} size={64} color={config.targetColor} />
          </button>
        </div>
      )}

      {/* 5. WIPE CLEAN */}
      {config.mode === 'wipe-clean' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              if (wipedPct >= 45) {
                soundEngine.playCorrect();
                onWin();
              } else {
                onWrong('Wipe away more of the fog first!');
              }
            }}
            className="flex flex-col items-center gap-2 active:scale-95"
          >
            <IconArt name={config.targetIcon} size={96} color={config.targetColor} />
            <span className="font-display font-bold text-base text-slate-900 bg-white/80 px-3 py-1 rounded-full">
              {config.targetLabel}
            </span>
          </button>

          {/* Fog grid overlay */}
          {wipedPct < 88 && (
            <div
              className="absolute inset-0 grid grid-cols-5 grid-rows-5"
              onPointerMove={(e) => {
                if (e.buttons !== 1 && e.pointerType === 'mouse') return;
                const el = document.elementFromPoint(e.clientX, e.clientY);
                const idx = el?.getAttribute('data-wipe');
                if (idx) wipeIndex(Number(idx));
              }}
            >
              {wipeTiles.map((cleared, i) => (
                <div
                  key={i}
                  data-wipe={i}
                  onPointerDown={() => wipeIndex(i)}
                  className={`transition-opacity duration-200 bg-slate-200/95 backdrop-blur-sm ${
                    cleared ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                />
              ))}
            </div>
          )}
          <span className="pointer-events-none absolute bottom-2 right-3 text-[11px] font-mono-num font-bold bg-black/50 text-white px-2 py-0.5 rounded">
            Cleared {wipedPct}%
          </span>
        </div>
      )}

      {/* 6. DARK SWITCH */}
      {config.mode === 'dark-switch' && (
        <div className="w-full h-full relative flex flex-col items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              const next = !lightsOff;
              setLightsOff(next);
              soundEngine.playClick();
              if (next) {
                soundEngine.playCorrect();
                setTimeout(() => onWin(), 520);
              }
            }}
            className={`absolute top-2 right-2 p-2 rounded-xl bg-white/90 shadow-md active:scale-90 ${
              hintLevel >= 2 ? 'ring-4 ring-amber-400 animate-bm-bounce' : ''
            }`}
            aria-label="Light switch"
          >
            <IconArt name="switch" size={38} secondaryColor={lightsOff ? 'off' : 'on'} />
          </button>

          <IconArt name={config.targetIcon} size={110} />
          <span className={`font-display font-bold text-lg ${lightsOff ? 'text-amber-300' : 'text-amber-900'}`}>
            {lightsOff ? 'Goodnight! Zzz...' : 'Too bright to sleep!'}
          </span>
        </div>
      )}

      {/* 7. HOLD CHARGE */}
      {config.mode === 'hold-charge' && (
        <div className="flex flex-col items-center gap-5">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${(charge / 100) * 326.7} 326.7`}
              />
            </svg>
            <button
              type="button"
              onPointerDown={startHold}
              onPointerUp={stopHold}
              onPointerLeave={stopHold}
              onPointerCancel={stopHold}
              className="w-28 h-28 rounded-full bg-white/15 hover:bg-white/25 border-2 border-white/40 flex flex-col items-center justify-center active:scale-95"
            >
              <IconArt name={config.targetIcon} size={62} />
            </button>
          </div>
          <span className="font-mono-num font-bold text-lg text-white">
            {Math.round(charge)}% · {config.targetLabel}
          </span>
        </div>
      )}

      {/* 8. DRAG PROMPT COVER */}
      {config.mode === 'drag-prompt' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              soundEngine.playCorrect();
              onWin();
            }}
            className="flex flex-col items-center gap-2 active:scale-95"
          >
            <IconArt name={config.targetIcon} size={88} />
            <span className="font-display font-bold text-sm text-amber-900">{config.targetLabel}</span>
          </button>

          <div
            onPointerDown={(e) => {
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              setDraggingCover(true);
            }}
            className="absolute w-44 h-44 rounded-3xl bg-indigo-600 text-white shadow-xl flex flex-col items-center justify-center gap-2 cursor-grab active:cursor-grabbing z-20"
            style={{
              left: `${coverPos.x}%`,
              top: `${coverPos.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <IconArt name={config.decoyIcon || 'shield'} size={66} />
            <span className="text-xs font-bold">{config.decoyLabel}</span>
          </div>
        </div>
      )}

      {/* 9. DODGE BUTTON */}
      {config.mode === 'dodge-button' && (
        <div className="relative w-full h-full flex flex-col items-center justify-end pb-10">
          <button
            type="button"
            onPointerEnter={() =>
              setDodgePos({ x: 20 + Math.random() * 60, y: 18 + Math.random() * 34 })
            }
            onClick={() =>
              setDodgePos({ x: 20 + Math.random() * 60, y: 18 + Math.random() * 34 })
            }
            className="absolute px-7 py-3 rounded-2xl bg-rose-500 text-white font-display font-bold text-lg shadow-lg transition-all duration-150"
            style={{
              left: `${dodgePos.x}%`,
              top: `${dodgePos.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {config.decoyLabel || 'YES'}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playCorrect();
              onWin();
            }}
            className={`px-8 py-3 rounded-2xl bg-emerald-500 text-white font-display font-bold text-lg shadow-md active:scale-95 ${
              hintLevel >= 2 ? 'ring-4 ring-amber-400' : ''
            }`}
          >
            {config.targetLabel || 'NO'}
          </button>
        </div>
      )}
    </div>
  );
};
