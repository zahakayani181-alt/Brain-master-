import React, { useState } from 'react';
import { Delete, CornerDownLeft } from 'lucide-react';
import { MathLogicConfig } from '../../types/game';
import { IconArt } from '../IconArt';

interface Props {
  config: MathLogicConfig;
  hintLevel: number;
  onWin: () => void;
  onWrong: (msg?: string) => void;
}

export const MathLogicEngine: React.FC<Props> = ({ config, hintLevel, onWin, onWrong }) => {
  const [typed, setTyped] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [switches, setSwitches] = useState([false, false, false]);

  const checkAnswer = (val: string) => {
    const clean = val.trim().toLowerCase();
    const expected = config.answer.trim().toLowerCase();
    const alts = (config.alternateAnswers ?? []).map((a) => a.trim().toLowerCase());
    if (clean === expected || alts.includes(clean)) {
      setSelectedChoice(val);
      setTimeout(() => onWin(), 280);
    } else {
      setSelectedChoice(null);
      setTyped('');
      onWrong('Not quite! Re-check the clue and try again.');
    }
  };

  const renderClock = () => {
    const h = config.clockTime?.hour ?? 3;
    const m = config.clockTime?.minute ?? 0;
    const minAngle = m * 6;
    const hourAngle = (h % 12) * 30 + m * 0.5;
    return (
      <div className="flex flex-col items-center gap-2">
        <svg width="160" height="160" viewBox="0 0 120 120" className="drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#fff" stroke="#1e293b" strokeWidth="4" />
          {[...Array(12)].map((_, i) => {
            const a = ((i + 1) * 30 - 90) * (Math.PI / 180);
            const tx = 60 + Math.cos(a) * 41;
            const ty = 60 + Math.sin(a) * 41 + 4;
            return (
              <text key={i} x={tx} y={ty} textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
                {i + 1}
              </text>
            );
          })}
          {/* Hour hand */}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="34"
            stroke="#1e293b"
            strokeWidth="4.5"
            strokeLinecap="round"
            transform={`rotate(${hourAngle} 60 60)`}
          />
          {/* Minute hand */}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="20"
            stroke="#ef4444"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${minAngle} 60 60)`}
          />
          <circle cx="60" cy="60" r="4.2" fill="#1e293b" />
        </svg>
        {config.clockTime?.label && (
          <span className="font-mono-num text-sm font-bold text-[var(--bm-ink-muted)]">
            {config.clockTime.label}
          </span>
        )}
      </div>
    );
  };

  const renderVisual = () => {
    if (config.visualType === 'equations' && config.equations) {
      return (
        <div className="w-full max-w-[340px] bm-card rounded-3xl p-4 flex flex-col gap-3">
          {config.equations.map((row, ri) => {
            const ops = (row.operator ?? '+').split(' ');
            return (
              <div
                key={ri}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-2xl ${
                  row.result === '?' ? 'bg-amber-50 border-2 border-amber-300' : 'bg-[var(--bm-surface-alt)]'
                }`}
              >
                <div className="flex items-center gap-1.5 flex-wrap">
                  {row.items.map((item, ii) => (
                    <React.Fragment key={ii}>
                      {ii > 0 && (
                        <span className="font-display font-bold text-lg text-[var(--bm-ink-muted)] px-0.5">
                          {ops[ii - 1] ?? ops[0] ?? '+'}
                        </span>
                      )}
                      <IconArt name={item.icon} size={34} color={item.color} />
                    </React.Fragment>
                  ))}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-display font-bold text-lg text-[var(--bm-ink-muted)]">=</span>
                  <span className="font-mono-num font-bold text-xl text-[var(--bm-ink)] min-w-[28px] text-right">
                    {row.result}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    if (config.visualType === 'sequence' && config.sequence) {
      return (
        <div className="w-full max-w-[350px] flex flex-wrap items-center justify-center gap-2 py-4">
          {config.sequence.map((tok, i) => (
            <div
              key={i}
              className={`min-w-[54px] px-3 py-3 rounded-2xl font-mono-num font-bold text-lg text-center border-2 ${
                tok.includes('?')
                  ? 'bg-amber-100 border-amber-400 text-amber-900 scale-105'
                  : 'bm-card text-[var(--bm-ink)] border-transparent'
              }`}
            >
              {tok}
            </div>
          ))}
        </div>
      );
    }

    if (config.visualType === 'clock') {
      return renderClock();
    }

    if (config.visualType === 'scale') {
      return (
        <div className="w-full max-w-[340px] bm-card rounded-3xl p-4 flex flex-col items-center gap-2">
          <div className="w-full flex items-end justify-around pb-1 border-b-4 border-slate-700">
            <div className="flex items-center gap-1 bg-sky-50 px-3 py-2 rounded-2xl border border-sky-200">
              {(config.scaleLeft ?? []).map((it, i) => (
                <div key={i} className="flex flex-col items-center">
                  <IconArt name={it.icon} size={36} color={it.color} />
                  {it.label && <span className="text-[11px] font-bold">{it.label}</span>}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 bg-amber-50 px-3 py-2 rounded-2xl border border-amber-200">
              {(config.scaleRight ?? []).map((it, i) => (
                <div key={i} className="flex flex-col items-center">
                  <IconArt name={it.icon} size={36} color={it.color} />
                  {it.label && <span className="text-[11px] font-bold text-amber-900">{it.label}</span>}
                </div>
              ))}
            </div>
          </div>
          <div className="w-0 h-0 border-l-[16px] border-r-[16px] border-b-[22px] border-l-transparent border-r-transparent border-b-slate-700" />
          <span className="text-xs font-semibold text-[var(--bm-ink-muted)]">Balanced (=)</span>
        </div>
      );
    }

    if (config.visualType === 'switches') {
      return (
        <div className="flex items-center justify-center gap-4 py-4">
          {switches.map((on, i) => (
            <button
              key={i}
              type="button"
              onClick={() =>
                setSwitches((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
              }
              className="flex flex-col items-center gap-2 p-3 rounded-2xl bm-card active:scale-95 transition-transform"
            >
              <IconArt name="switch" size={50} secondaryColor={on ? 'on' : 'off'} />
              <span className="font-display font-bold text-xs text-[var(--bm-ink)]">
                Switch {i + 1}: {on ? 'ON' : 'OFF'}
              </span>
            </button>
          ))}
        </div>
      );
    }

    if (config.visualType === 'scene' && config.sceneProps) {
      return (
        <div
          className="relative w-full max-w-[340px] h-[170px] rounded-3xl overflow-hidden border-2 border-black/10"
          style={{ background: config.sceneBg || 'var(--bm-surface-alt)' }}
        >
          {config.sceneProps.map((p) => (
            <div
              key={p.id}
              className="absolute flex items-center justify-center"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                transform: `translate(-50%, -50%) rotate(${p.rotate ?? 0}deg)`,
              }}
            >
              <IconArt name={p.icon} size={p.size} color={p.color} />
            </div>
          ))}
        </div>
      );
    }

    if (config.visualType === 'cards' && config.cards) {
      if (config.inputMode === 'tap-card') {
        return (
          <div className="w-full max-w-[340px] grid grid-cols-1 gap-3">
            {config.cards.map((c, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (idx === config.cardCorrectIndex) {
                    setSelectedChoice(c.title);
                    setTimeout(() => onWin(), 280);
                  } else {
                    onWrong('Think through the clues once more!');
                  }
                }}
                className={`flex items-center gap-3 p-3.5 rounded-2xl bm-card text-left transition-transform active:scale-95 ${
                  selectedChoice === c.title ? 'ring-4 ring-emerald-400' : ''
                } ${hintLevel >= 2 && idx === config.cardCorrectIndex ? 'ring-2 ring-amber-400' : ''}`}
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--bm-surface-alt)] flex items-center justify-center shrink-0">
                  <IconArt name={c.icon || 'star'} size={36} color={c.color} />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-bold text-base text-[var(--bm-ink)]">{c.title}</div>
                  {c.subtitle && (
                    <div className="text-xs text-[var(--bm-ink-muted)] truncate">{c.subtitle}</div>
                  )}
                </div>
              </button>
            ))}
          </div>
        );
      }

      return (
        <div className="w-full max-w-[340px] grid grid-cols-2 gap-2.5">
          {config.cards.map((c, idx) => {
            const isHintTarget = hintLevel >= 2 && c.title === config.answer;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => checkAnswer(c.title)}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl bm-card active:scale-95 transition-transform ${
                  selectedChoice === c.title ? 'ring-4 ring-emerald-400 bg-emerald-50' : ''
                } ${isHintTarget ? 'ring-4 ring-amber-400' : ''}`}
              >
                <IconArt name={c.icon || 'star'} size={38} color={c.color} />
                <span className="font-display font-bold text-sm text-[var(--bm-ink)]">{c.title}</span>
              </button>
            );
          })}
        </div>
      );
    }

    return null;
  };

  const showSeparateChoices = config.inputMode === 'choices' && config.visualType !== 'cards';

  return (
    <div className="flex flex-col w-full h-full items-center justify-center gap-4 px-1">
      {renderVisual()}

      {showSeparateChoices && config.choices && (
        <div className="w-full max-w-[340px] grid grid-cols-2 gap-2.5">
          {config.choices.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => checkAnswer(ch)}
              className={`min-h-[48px] px-4 py-2.5 rounded-2xl font-display font-bold text-base bm-card active:scale-95 transition-transform ${
                selectedChoice === ch ? 'ring-4 ring-emerald-400 bg-emerald-50 text-emerald-900' : 'text-[var(--bm-ink)]'
              } ${hintLevel >= 2 && ch === config.answer ? 'ring-4 ring-amber-400' : ''}`}
            >
              {ch}
            </button>
          ))}
        </div>
      )}

      {config.inputMode === 'keypad' && (
        <div className="w-full max-w-[290px] flex flex-col gap-2">
          <div className="h-12 rounded-2xl bm-card flex items-center justify-center gap-1 font-mono-num font-bold text-2xl text-[var(--bm-ink)]">
            <span>{typed || '?'}</span>
            {config.unit && <span className="text-sm text-[var(--bm-ink-muted)]">{config.unit}</span>}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['1','2','3','4','5','6','7','8','9'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setTyped((t) => (t.length < 5 ? t + d : t))}
                className="h-11 rounded-xl bm-card font-mono-num font-bold text-lg text-[var(--bm-ink)] active:scale-95 transition-transform"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setTyped((t) => t.slice(0, -1))}
              className="h-11 rounded-xl bm-card-alt flex items-center justify-center text-[var(--bm-ink)] active:scale-95"
              aria-label="Delete"
            >
              <Delete className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setTyped((t) => (t.length < 5 ? t + '0' : t))}
              className="h-11 rounded-xl bm-card font-mono-num font-bold text-lg text-[var(--bm-ink)] active:scale-95"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => checkAnswer(typed)}
              disabled={!typed}
              className="h-11 rounded-xl bg-[var(--bm-secondary)] text-white font-bold flex items-center justify-center active:scale-95 disabled:opacity-40"
              aria-label="Submit"
            >
              <CornerDownLeft className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
