import React, { useState } from 'react';
import { HiddenConfig } from '../../types/game';
import { IconArt } from '../IconArt';

interface Props {
  config: HiddenConfig;
  hintLevel: number;
  onWin: () => void;
  onWrong: (msg?: string) => void;
}

export const HiddenObjectEngine: React.FC<Props> = ({ config, hintLevel, onWin, onWrong }) => {
  const targets = config.targetIds ?? [config.targetId];
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [ripple, setRipple] = useState<{ x: number; y: number; ok: boolean } | null>(null);

  const handlePropTap = (id: string, x: number, y: number, e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    if (targets.includes(id)) {
      if (foundIds.includes(id)) return;
      const next = [...foundIds, id];
      setFoundIds(next);
      setRipple({ x, y, ok: true });
      setTimeout(() => setRipple(null), 500);
      if (next.length >= targets.length) {
        setTimeout(() => onWin(), 360);
      }
    } else {
      setRipple({ x, y, ok: false });
      setTimeout(() => setRipple(null), 400);
      onWrong(`That is not the ${config.targetName}! Keep looking.`);
    }
  };

  const handleStageTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setRipple({ x, y, ok: false });
    setTimeout(() => setRipple(null), 400);
    onWrong(`Not there! Search carefully for the ${config.targetName}.`);
  };

  const unfoundTargets = targets.filter((id) => !foundIds.includes(id));

  return (
    <div className="flex flex-col w-full h-full items-center justify-center gap-2.5">
      {targets.length > 1 && (
        <div className="text-xs font-semibold tracking-wide text-[var(--bm-ink-muted)] font-mono-num">
          Found: {foundIds.length} / {targets.length}
        </div>
      )}

      <div
        onClick={handleStageTap}
        className="relative w-full max-w-[360px] aspect-[4/4.3] rounded-3xl overflow-hidden border-2 border-black/10 shadow-inner cursor-pointer touch-stage"
        style={{ background: config.bg }}
      >
        {/* Decorative subtle vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/10" />

        {config.props.map((prop) => {
          const isTarget = targets.includes(prop.id);
          const isFound = foundIds.includes(prop.id);
          const showHintRing = hintLevel >= 2 && isTarget && !isFound && prop.id === unfoundTargets[0];

          return (
            <button
              key={prop.id}
              type="button"
              onClick={(e) => handlePropTap(prop.id, prop.x, prop.y, e)}
              aria-label={isTarget ? config.targetName : prop.icon}
              className={`absolute flex items-center justify-center transition-transform duration-200 focus:outline-none ${
                isFound ? 'scale-125 pointer-events-none' : 'active:scale-95 hover:scale-105'
              }`}
              style={{
                left: `${prop.x}%`,
                top: `${prop.y}%`,
                width: Math.max(44, prop.size),
                height: Math.max(44, prop.size),
                transform: `translate(-50%, -50%) rotate(${prop.rotate ?? 0}deg) scaleX(${prop.flipX ? -1 : 1})`,
                opacity: prop.opacity ?? 1,
                zIndex: isFound ? 30 : prop.z ?? (isTarget ? 10 : 5),
              }}
            >
              {showHintRing && (
                <span className="pointer-events-none absolute inset-[-10px] rounded-full border-4 border-amber-400 animate-bm-pulse-ring" />
              )}
              {isFound && (
                <span className="pointer-events-none absolute inset-[-8px] rounded-full border-4 border-emerald-400 bg-emerald-400/20 animate-bm-pop" />
              )}
              <IconArt
                name={prop.icon}
                size={prop.size}
                color={prop.color}
                secondaryColor={prop.secondaryColor}
              />
            </button>
          );
        })}

        {ripple && (
          <span
            className={`pointer-events-none absolute w-11 h-11 rounded-full border-4 ${
              ripple.ok ? 'border-emerald-400 bg-emerald-300/30' : 'border-rose-500 bg-rose-400/20'
            } animate-bm-pop`}
            style={{
              left: `${ripple.x}%`,
              top: `${ripple.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        )}
      </div>

      <p className="text-xs font-medium text-[var(--bm-ink-muted)]">
        Tap the hidden <strong className="text-[var(--bm-ink)]">{config.targetName}</strong>
      </p>
    </div>
  );
};
