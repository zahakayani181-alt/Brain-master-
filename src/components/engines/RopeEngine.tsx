import React, { useRef, useState } from 'react';
import { Scissors } from 'lucide-react';
import { RopeConfig } from '../../types/game';
import { IconArt } from '../IconArt';
import { soundEngine } from '../../audio/soundEngine';

interface Props {
  config: RopeConfig;
  hintLevel: number;
  onWin: () => void;
  onWrong: (msg?: string) => void;
}

export const RopeEngine: React.FC<Props> = ({ config, hintLevel, onWin, onWrong }) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [cutIds, setCutIds] = useState<string[]>([]);
  const [swiping, setSwiping] = useState(false);
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);
  const [explodedId, setExplodedId] = useState<string | null>(null);

  const cutRope = (ropeId: string) => {
    if (cutIds.includes(ropeId)) return;
    const rope = config.ropes.find((r) => r.id === ropeId);
    if (!rope) return;

    soundEngine.playSnip();
    setCutIds((prev) => [...prev, ropeId]);

    if (!rope.correct) {
      setExplodedId(ropeId);
      setTimeout(() => {
        onWrong(rope.danger ? 'Boom! Wrong rope—watch out for traps!' : 'Oops! That rope dropped the wrong item.');
        setCutIds((prev) => prev.filter((id) => id !== ropeId));
        setExplodedId(null);
      }, 650);
      return;
    }

    if (config.inOrder) {
      const expectedOrder = cutIds.filter((id) => config.ropes.find((r) => r.id === id)?.correct).length + 1;
      if (rope.cutOrder !== expectedOrder) {
        setTimeout(() => {
          onWrong(`Wrong order! Cut rope #${expectedOrder} first.`);
          setCutIds((prev) => prev.filter((id) => id !== ropeId));
        }, 420);
        return;
      }
    }

    soundEngine.playDrop();
    const correctCutCount = [...cutIds, ropeId].filter(
      (id) => config.ropes.find((r) => r.id === id)?.correct
    ).length;

    if (correctCutCount >= config.requiredCorrectCount) {
      setTimeout(() => onWin(), 650);
    }
  };

  const checkSwipeCut = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((clientX - rect.left) / rect.width) * 100;
    const py = ((clientY - rect.top) / rect.height) * 100;
    setTrail((t) => [...t.slice(-10), { x: px, y: py }]);

    config.ropes.forEach((rope) => {
      if (cutIds.includes(rope.id)) return;
      const minY = rope.anchorY + 3;
      const maxY = rope.endY - 2;
      if (py < minY || py > maxY) return;
      const t = (py - rope.anchorY) / (rope.endY - rope.anchorY);
      const lineX = rope.anchorX + (rope.endX - rope.anchorX) * t;
      if (Math.abs(px - lineX) < 7.5) {
        cutRope(rope.id);
      }
    });
  };

  const nextOrder = cutIds.filter((id) => config.ropes.find((r) => r.id === id)?.correct).length + 1;

  return (
    <div className="flex flex-col w-full h-full items-center justify-center gap-2.5">
      <div
        ref={stageRef}
        onPointerDown={(e) => {
          setSwiping(true);
          setTrail([]);
          checkSwipeCut(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!swiping) return;
          checkSwipeCut(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          setSwiping(false);
          setTimeout(() => setTrail([]), 160);
        }}
        onPointerCancel={() => {
          setSwiping(false);
          setTrail([]);
        }}
        className="relative w-full max-w-[360px] aspect-[4/4.4] rounded-3xl overflow-hidden border-2 border-black/10 shadow-inner touch-stage cursor-crosshair"
        style={{ background: config.bg }}
      >
        {/* Top wooden beam */}
        <div className="absolute top-0 left-0 right-0 h-5 bg-amber-900 border-b-2 border-amber-950 shadow-sm z-20" />

        {/* SVG Ropes + Swipe trail */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
          {config.ropes.map((rope) => {
            const isCut = cutIds.includes(rope.id);
            const midX = (rope.anchorX + rope.endX) / 2;
            const midY = (rope.anchorY + rope.endY) / 2;
            const isHintTarget =
              hintLevel >= 2 &&
              rope.correct &&
              !isCut &&
              (!config.inOrder || rope.cutOrder === nextOrder);

            return (
              <g key={rope.id}>
                {isHintTarget && (
                  <line
                    x1={rope.anchorX}
                    y1={rope.anchorY}
                    x2={rope.endX}
                    y2={rope.endY}
                    stroke="#facc15"
                    strokeWidth="3.2"
                    strokeOpacity="0.65"
                  />
                )}
                {!isCut ? (
                  <line
                    x1={rope.anchorX}
                    y1={rope.anchorY}
                    x2={rope.endX}
                    y2={rope.endY}
                    stroke={rope.color}
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                ) : (
                  <line
                    x1={rope.anchorX}
                    y1={rope.anchorY}
                    x2={midX}
                    y2={midY - 3}
                    stroke={rope.color}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeDasharray="1.8 1.2"
                  />
                )}
              </g>
            );
          })}

          {trail.length > 1 && (
            <polyline
              fill="none"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={trail.map((p) => `${p.x},${p.y}`).join(' ')}
            />
          )}
        </svg>

        {/* Anchors, cut order badges, and tap-to-cut hotspots */}
        {config.ropes.map((rope) => {
          const isCut = cutIds.includes(rope.id);
          const isExploded = explodedId === rope.id;
          const midX = (rope.anchorX + rope.endX) / 2;
          const midY = (rope.anchorY + rope.endY) / 2;
          const dropY = isCut && rope.correct ? config.goalY - 4 : isCut ? 86 : rope.endY;
          const dropX = isCut && rope.correct ? config.goalX : rope.endX;

          return (
            <React.Fragment key={rope.id}>
              {/* Top anchor pin */}
              <div
                className="pointer-events-none absolute w-4 h-4 rounded-full bg-slate-200 border-2 border-slate-700 z-20 flex items-center justify-center"
                style={{ left: `${rope.anchorX}%`, top: `${rope.anchorY - 3}%`, transform: 'translate(-50%, -50%)' }}
              >
                {config.inOrder && rope.cutOrder && (
                  <span className="absolute -bottom-5 text-[10px] font-bold bg-slate-900 text-white px-1.5 rounded-full font-mono-num">
                    #{rope.cutOrder}
                  </span>
                )}
              </div>

              {/* Tap-friendly scissor target button on rope */}
              {!isCut && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    cutRope(rope.id);
                  }}
                  aria-label={`Cut rope ${rope.id}`}
                  className="absolute w-10 h-10 rounded-full flex items-center justify-center bg-white/80 hover:bg-white shadow-sm border border-black/10 z-30 active:scale-90 transition-transform"
                  style={{ left: `${midX}%`, top: `${midY}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <Scissors className="w-4 h-4 text-slate-700" />
                </button>
              )}

              {/* Hanging / Falling payload */}
              <div
                className={`pointer-events-none absolute flex items-center justify-center z-20 ${
                  isExploded ? 'scale-150 opacity-0' : ''
                }`}
                style={{
                  left: `${dropX}%`,
                  top: `${dropY}%`,
                  transform: 'translate(-50%, -50%)',
                  transition: isCut
                    ? 'top 520ms cubic-bezier(0.55, 0.055, 0.675, 0.19), left 520ms ease-out, transform 300ms ease, opacity 350ms ease'
                    : 'none',
                }}
              >
                <IconArt name={rope.payloadIcon} size={46} color={rope.payloadColor} />
              </div>
            </React.Fragment>
          );
        })}

        {/* Goal target at bottom */}
        <div
          className="pointer-events-none absolute flex flex-col items-center z-20"
          style={{ left: `${config.goalX}%`, top: `${config.goalY}%`, transform: 'translate(-50%, -50%)' }}
        >
          <IconArt name={config.goalIcon} size={66} color={config.goalColor} />
          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-black/50 text-white mt-0.5">
            {config.goalLabel}
          </span>
        </div>
      </div>

      <p className="text-xs font-medium text-[var(--bm-ink-muted)]">
        Swipe across a rope or tap the scissors to cut it
      </p>
    </div>
  );
};
