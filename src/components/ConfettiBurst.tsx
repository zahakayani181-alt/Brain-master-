import React, { useMemo } from 'react';

interface ConfettiBurstProps {
  active: boolean;
  count?: number;
}

const COLORS = ['#ff5a5f', '#fbbf24', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#f97316'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ active, count = 34 }) => {
  const pieces = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 90 + Math.random() * 140;
      const tx = `${Math.round(Math.cos(angle) * dist)}px`;
      const ty = `${Math.round(Math.sin(angle) * dist - 40)}px`;
      const rot = `${Math.round((Math.random() - 0.5) * 680)}deg`;
      const color = COLORS[i % COLORS.length];
      const size = 6 + (i % 4) * 2;
      const delay = `${(i % 6) * 25}ms`;
      const isCircle = i % 3 === 0;
      return { tx, ty, rot, color, size, delay, isCircle };
    });
  }, [count]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {pieces.map((p, idx) => (
        <span
          key={idx}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.isCircle ? p.size : p.size * 0.55,
            backgroundColor: p.color,
            borderRadius: p.isCircle ? '999px' : '2px',
            '--tx': p.tx,
            '--ty': p.ty,
            '--rot': p.rot,
            animation: `bm-confetti 920ms cubic-bezier(0.16, 1, 0.3, 1) ${p.delay} forwards`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};
