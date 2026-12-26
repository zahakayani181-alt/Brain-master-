import React from 'react';
import { MascotMood } from '../types/game';

interface MascotBadgeProps {
  mood: MascotMood;
  size?: number;
  className?: string;
}

// Expressive animated cartoon brain mascot for live gameplay reactions
export const MascotBadge: React.FC<MascotBadgeProps> = ({ mood, size = 44, className = '' }) => {
  const isHappy = mood === 'happy' || mood === 'victory';
  const isOops = mood === 'oops';
  const isHint = mood === 'hint';
  const isThink = mood === 'thinking';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${
        mood === 'victory' ? 'animate-bm-bounce' : ''
      } ${isOops ? 'animate-bm-shake' : ''} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 80 80" width={size} height={size} className="overflow-visible">
        {/* Glow behind mascot on hint / victory */}
        {(isHint || mood === 'victory') && (
          <circle cx="40" cy="40" r="36" fill={isHint ? '#fde047' : '#34d399'} opacity="0.28" />
        )}

        {/* Brain body */}
        <path
          d="M22 54 C11 52 8 36 16 28 C16 16 30 11 39 18 C48 11 63 16 64 28 C72 36 69 52 58 54 C56 64 46 66 40 60 C34 66 24 64 22 54 Z"
          fill="#fb8aa0"
          stroke="#1e293b"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Soft brain wrinkles */}
        <path
          d="M26 24 C30 22 33 26 30 30 M54 24 C50 22 47 26 50 30 M40 19 V26 M20 42 C24 41 25 46 21 48 M60 42 C56 41 55 46 59 48"
          fill="none"
          stroke="#e15874"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Round glasses */}
        <circle cx="30" cy="39" r="9.5" fill="#e0f2fe" fillOpacity="0.45" stroke="#1e293b" strokeWidth="2.8" />
        <circle cx="50" cy="39" r="9.5" fill="#e0f2fe" fillOpacity="0.45" stroke="#1e293b" strokeWidth="2.8" />
        <path d="M39.5 39 H40.5" stroke="#1e293b" strokeWidth="2.8" />

        {/* Eyes */}
        {isHappy ? (
          <>
            <path d="M26 40 Q30 34 34 40" fill="none" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M46 40 Q50 34 54 40" fill="none" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : isOops ? (
          <>
            <path d="M26 36 L33 42 M33 36 L26 42" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M47 36 L54 42 M54 36 L47 42" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx={isThink ? 31.5 : 30} cy={isThink ? 37.5 : 39} r="3.2" fill="#1e293b" />
            <circle cx={isThink ? 51.5 : 50} cy={isThink ? 37.5 : 39} r="3.2" fill="#1e293b" />
            <circle cx={isThink ? 32.5 : 31} cy="37" r="1.2" fill="white" />
            <circle cx={isThink ? 52.5 : 51} cy="37" r="1.2" fill="white" />
          </>
        )}

        {/* Cheeks */}
        <ellipse cx="22" cy="47" rx="4" ry="2.2" fill="#f43f5e" opacity="0.45" />
        <ellipse cx="58" cy="47" rx="4" ry="2.2" fill="#f43f5e" opacity="0.45" />

        {/* Mouth */}
        {isHappy ? (
          <path d="M33 49 Q40 57 47 49" fill="#9f1239" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
        ) : isOops ? (
          <circle cx="40" cy="52" r="3.6" fill="#9f1239" stroke="#1e293b" strokeWidth="2.2" />
        ) : isThink ? (
          <path d="M36 51 H44" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
        ) : (
          <path d="M35 49 Q40 54 45 49" fill="none" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
        )}

        {/* Lightbulb on Hint mood */}
        {isHint && (
          <g transform="translate(56, 2)">
            <circle cx="10" cy="10" r="8" fill="#fde047" stroke="#1e293b" strokeWidth="2" />
            <rect x="7" y="16" width="6" height="4" rx="1" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
};
