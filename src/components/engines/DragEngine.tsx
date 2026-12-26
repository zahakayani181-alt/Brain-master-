import React, { useRef, useState } from 'react';
import { DragConfig, DragItem } from '../../types/game';
import { IconArt } from '../IconArt';
import { soundEngine } from '../../audio/soundEngine';

interface Props {
  config: DragConfig;
  hintLevel: number;
  onWin: () => void;
  onWrong: (msg?: string) => void;
}

export const DragEngine: React.FC<Props> = ({ config, hintLevel, onWin, onWrong }) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [items, setItems] = useState<(DragItem & { secondaryColor?: string })[]>(
    () => config.items.map((it) => ({ ...it }))
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [droppedIds, setDroppedIds] = useState<string[]>([]);
  const [combined, setCombined] = useState(false);

  const getRelPos = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 50, y: 50 };
    const x = Math.min(92, Math.max(8, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(92, Math.max(8, ((clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const handlePointerDown = (item: DragItem, e: React.PointerEvent) => {
    e.stopPropagation();
    if (config.mode === 'uncover-tap' && item.id === config.tapTargetId) {
      soundEngine.playCorrect();
      onWin();
      return;
    }
    if (!item.draggable) return;
    if (droppedIds.includes(item.id)) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDraggingId(item.id);
    soundEngine.playPop();
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingId) return;
    const pos = getRelPos(e.clientX, e.clientY);
    setItems((prev) =>
      prev.map((it) => (it.id === draggingId ? { ...it, x: pos.x, y: pos.y } : it))
    );
  };

  const handlePointerUp = () => {
    if (!draggingId) return;
    const moved = items.find((it) => it.id === draggingId);
    setDraggingId(null);
    if (!moved) return;

    if (config.mode === 'drop-zone' && config.zones) {
      const hitZone = config.zones.find(
        (z) => Math.hypot(moved.x - z.x, moved.y - z.y) <= z.radius + 7
      );
      if (hitZone) {
        if (hitZone.accepts.includes(moved.id)) {
          soundEngine.playCorrect();
          const next = [...droppedIds, moved.id];
          setDroppedIds(next);
          setItems((prev) =>
            prev.map((it) =>
              it.id === moved.id ? { ...it, x: hitZone.x, y: hitZone.y, draggable: false } : it
            )
          );
          if (next.length >= (config.requiredDrops ?? 1)) {
            setTimeout(() => onWin(), 420);
          }
        } else {
          onWrong('Oops! That object does not belong there.');
          // bounce back
          const orig = config.items.find((o) => o.id === moved.id);
          if (orig) {
            setItems((prev) => prev.map((it) => (it.id === moved.id ? { ...it, x: orig.x, y: orig.y } : it)));
          }
        }
      }
    }

    if (config.mode === 'combine' && config.combinePair) {
      const [idA, idB] = config.combinePair;
      const otherId = moved.id === idA ? idB : moved.id === idB ? idA : null;
      if (otherId) {
        const other = items.find((it) => it.id === otherId);
        if (other && Math.hypot(moved.x - other.x, moved.y - other.y) <= 20) {
          soundEngine.playCorrect();
          setCombined(true);
          setItems((prev) =>
            prev.map((it) =>
              it.id === idA || it.id === idB
                ? { ...it, x: other.x, y: other.y, secondaryColor: 'lit' }
                : it
            )
          );
          setTimeout(() => onWin(), 520);
        }
      }
    }
  };

  return (
    <div className="flex flex-col w-full h-full items-center justify-center gap-2.5">
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full max-w-[360px] aspect-[4/4.3] rounded-3xl overflow-hidden border-2 border-black/10 shadow-inner touch-stage"
        style={{ background: config.bg }}
      >
        {/* Drop zone guide rings */}
        {config.zones?.map((z) => (
          <div
            key={z.id}
            className={`pointer-events-none absolute rounded-full border-2 border-dashed flex items-end justify-center pb-1.5 ${
              hintLevel >= 2 ? 'border-amber-400 bg-amber-300/20' : 'border-white/55 bg-white/10'
            }`}
            style={{
              left: `${z.x}%`,
              top: `${z.y}%`,
              width: `${z.radius * 2}%`,
              height: `${z.radius * 1.9}%`,
              transform: 'translate(-50%, -50%)',
              zIndex: 2,
            }}
          >
            {z.label && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/45 text-white whitespace-nowrap">
                {z.label}
              </span>
            )}
          </div>
        ))}

        {/* Interactive items */}
        {items.map((item) => {
          const isDragging = draggingId === item.id;
          const isDropped = droppedIds.includes(item.id);
          const showHint =
            hintLevel >= 2 &&
            ((config.mode === 'drop-zone' && item.isTarget && !isDropped) ||
              (config.mode === 'combine' && config.combinePair?.includes(item.id)) ||
              (config.mode === 'uncover-tap' && item.isTarget));

          return (
            <div
              key={item.id}
              onPointerDown={(e) => handlePointerDown(item, e)}
              className={`absolute flex flex-col items-center justify-center transition-transform ${
                item.draggable && !isDropped ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
              } ${isDragging ? 'scale-110 z-40' : ''}`}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                width: Math.max(48, item.size),
                height: Math.max(48, item.size),
                transform: 'translate(-50%, -50%)',
                zIndex: isDragging ? 40 : item.isObstacle ? 20 : item.isTarget ? 12 : 10,
                transition: isDragging ? 'none' : 'transform 160ms ease, left 200ms ease, top 200ms ease',
              }}
            >
              {showHint && (
                <span className="pointer-events-none absolute inset-[-10px] rounded-full border-4 border-amber-400 animate-bm-pulse-ring" />
              )}
              <IconArt
                name={item.icon}
                size={item.size}
                color={item.color}
                secondaryColor={item.secondaryColor}
              />
            </div>
          );
        })}

        {combined && config.resultIcon && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-black/15 animate-bm-pop z-50">
            <IconArt name={config.resultIcon} size={90} />
            <span className="font-display font-extrabold text-xl text-white drop-shadow">
              {config.resultLabel || 'Success!'}
            </span>
          </div>
        )}
      </div>

      <p className="text-xs font-medium text-[var(--bm-ink-muted)]">
        {config.mode === 'uncover-tap'
          ? 'Drag obstacles away, then tap the hidden item'
          : config.mode === 'combine'
          ? 'Drag one object onto another to combine them'
          : 'Touch and drag objects to solve the puzzle'}
      </p>
    </div>
  );
};
