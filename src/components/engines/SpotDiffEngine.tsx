import React, { useState } from 'react';
import { DiffConfig, SceneProp } from '../../types/game';
import { IconArt } from '../IconArt';

interface Props {
  config: DiffConfig;
  hintLevel: number;
  onWin: () => void;
  onWrong: (msg?: string) => void;
}

export const SpotDiffEngine: React.FC<Props> = ({ config, hintLevel, onWin, onWrong }) => {
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [miss, setMiss] = useState<{ x: number; y: number } | null>(null);

  const checkHit = (x: number, y: number) => {
    const hit = config.diffs.find((d) => {
      if (foundIds.includes(d.id)) return false;
      const dx = x - d.x;
      const dy = y - d.y;
      return Math.hypot(dx, dy) <= Math.max(15, d.radius);
    });

    if (hit) {
      const next = [...foundIds, hit.id];
      setFoundIds(next);
      if (next.length >= config.diffs.length) {
        setTimeout(() => onWin(), 420);
      }
    } else {
      setMiss({ x, y });
      setTimeout(() => setMiss(null), 400);
      onWrong('Look closer—both pictures match right there!');
    }
  };

  const handlePanelClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    checkHit(x, y);
  };

  const getMutatedProp = (prop: SceneProp): { prop: SceneProp; hidden: boolean } => {
    const mutation = config.diffs.find(
      (d) => Math.hypot(d.x - prop.x, d.y - prop.y) < 10
    );
    if (!mutation) return { prop, hidden: false };
    if (mutation.action === 'missing') return { prop, hidden: true };
    if (mutation.action === 'color') return { prop: { ...prop, color: mutation.newColor }, hidden: false };
    if (mutation.action === 'rotate') return { prop: { ...prop, rotate: mutation.newRotate ?? 90 }, hidden: false };
    if (mutation.action === 'flip') return { prop: { ...prop, flipX: !prop.flipX }, hidden: false };
    if (mutation.action === 'scale') return { prop: { ...prop, size: prop.size * (mutation.newScale ?? 1.35) }, hidden: false };
    return { prop, hidden: false };
  };

  const firstUnfound = config.diffs.find((d) => !foundIds.includes(d.id));

  const renderScene = (isBottom: boolean) => (
    <div
      onClick={handlePanelClick}
      className="relative w-full max-w-[360px] h-[175px] rounded-2xl overflow-hidden border-2 border-black/12 shadow-inner cursor-pointer touch-stage"
      style={{ background: config.bg }}
    >
      <span className="pointer-events-none absolute top-2 left-2.5 text-[10px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-black/40 text-white z-20">
        {isBottom ? 'B' : 'A'}
      </span>

      {config.props.map((baseProp) => {
        const res = isBottom ? getMutatedProp(baseProp) : { prop: baseProp, hidden: false };
        if (res.hidden) return null;
        const p = res.prop;
        return (
          <div
            key={p.id}
            className="pointer-events-none absolute flex items-center justify-center"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              transform: `translate(-50%, -50%) rotate(${p.rotate ?? 0}deg) scaleX(${p.flipX ? -1 : 1})`,
              zIndex: 5,
            }}
          >
            <IconArt name={p.icon} size={p.size} color={p.color} secondaryColor={p.secondaryColor} />
          </div>
        );
      })}

      {/* Found circles rendered on BOTH panels */}
      {config.diffs.map((d) => {
        const found = foundIds.includes(d.id);
        const hintHere = hintLevel >= 2 && firstUnfound?.id === d.id && !found;
        if (!found && !hintHere) return null;
        return (
          <span
            key={d.id}
            className={`pointer-events-none absolute rounded-full ${
              found
                ? 'w-12 h-12 border-4 border-emerald-400 bg-emerald-400/20 animate-bm-pop'
                : 'w-14 h-14 border-4 border-amber-400 animate-bm-pulse-ring'
            }`}
            style={{ left: `${d.x}%`, top: `${d.y}%`, transform: 'translate(-50%, -50%)', zIndex: 25 }}
          />
        );
      })}

      {miss && (
        <span
          className="pointer-events-none absolute text-rose-500 font-bold text-2xl animate-bm-pop z-30"
          style={{ left: `${miss.x}%`, top: `${miss.y}%`, transform: 'translate(-50%, -50%)' }}
        >
          ×
        </span>
      )}
    </div>
  );

  return (
    <div className="flex flex-col w-full h-full items-center justify-center gap-2.5">
      <div className="flex items-center gap-2 text-xs font-semibold text-[var(--bm-ink-muted)] font-mono-num">
        <span>Found</span>
        <span className="text-[var(--bm-ink)] font-bold">
          {foundIds.length} / {config.diffs.length}
        </span>
        <div className="flex gap-1 ml-1">
          {config.diffs.map((d) => (
            <span
              key={d.id}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                foundIds.includes(d.id) ? 'bg-emerald-500' : 'bg-black/15'
              }`}
            />
          ))}
        </div>
      </div>

      {renderScene(false)}
      {renderScene(true)}

      <p className="text-xs font-medium text-[var(--bm-ink-muted)]">
        Tap each difference on Picture A or Picture B
      </p>
    </div>
  );
};
