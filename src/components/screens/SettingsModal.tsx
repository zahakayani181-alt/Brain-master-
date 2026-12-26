import React, { useState } from 'react';
import { X, Volume2, Music, Smartphone, Palette, Coins, Check, RotateCcw } from 'lucide-react';
import { SaveState } from '../../types/game';
import { THEMES } from '../../data/themes';

interface Props {
  save: SaveState;
  onClose: () => void;
  onToggleSetting: (key: 'soundOn' | 'musicOn' | 'hapticsOn') => void;
  onSelectOrBuyTheme: (themeId: string) => void;
  onResetProgress: () => void;
}

export const SettingsModal: React.FC<Props> = ({
  save,
  onClose,
  onToggleSetting,
  onSelectOrBuyTheme,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-[360px] max-h-[88vh] bm-card rounded-[2rem] p-5 flex flex-col gap-4 animate-bm-pop bm-scroll">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-extrabold text-xl text-[var(--bm-ink)]">
            Settings & Themes
          </h2>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl hover:bg-black/5">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Audio & Haptics Toggles */}
        <div className="flex flex-col gap-2">
          {[
            { key: 'soundOn' as const, label: 'Sound Effects', icon: Volume2 },
            { key: 'musicOn' as const, label: 'Background Music', icon: Music },
            { key: 'hapticsOn' as const, label: 'Touch Vibration', icon: Smartphone },
          ].map(({ key, label, icon: Icon }) => {
            const active = save[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => onToggleSetting(key)}
                className="flex items-center justify-between p-3 rounded-2xl bm-card-alt active:scale-[0.98]"
              >
                <div className="flex items-center gap-2.5 text-sm font-bold text-[var(--bm-ink)]">
                  <Icon className="w-4 h-4 text-[var(--bm-secondary)]" />
                  <span>{label}</span>
                </div>
                <span
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                    active ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Unlockable Themes */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-display font-bold text-sm text-[var(--bm-ink)]">
              <Palette className="w-4 h-4 text-[var(--bm-primary)]" /> Unlockable Themes
            </span>
            <span className="flex items-center gap-1 text-xs font-mono-num font-bold text-amber-600">
              <Coins className="w-3.5 h-3.5" /> {save.coins}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {THEMES.map((theme) => {
              const owned = save.ownedThemes.includes(theme.id);
              const selected = save.activeTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onSelectOrBuyTheme(theme.id)}
                  className={`p-2.5 rounded-2xl border-2 flex flex-col gap-1.5 text-left transition-transform active:scale-95 ${
                    selected
                      ? 'border-[var(--bm-secondary)] bg-sky-50/40'
                      : 'border-transparent bm-card-alt'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {theme.preview.map((c, i) => (
                      <span
                        key={i}
                        className="w-5 h-5 rounded-full border border-black/15"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <div className="font-display font-bold text-xs text-[var(--bm-ink)] truncate">
                    {theme.name}
                  </div>
                  <div className="text-[10px] font-mono-num font-bold">
                    {selected ? (
                      <span className="text-emerald-600 flex items-center gap-0.5">
                        <Check className="w-3 h-3" /> Active
                      </span>
                    ) : owned ? (
                      <span className="text-[var(--bm-secondary)]">Equip</span>
                    ) : (
                      <span className="text-amber-600 flex items-center gap-0.5">
                        <Coins className="w-3 h-3" /> {theme.cost}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Reset Progress (safe inline confirmation, no window.confirm) */}
        <div className="pt-2 border-t border-[var(--bm-border)]">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full h-10 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="flex-1 h-10 rounded-xl bm-card-alt text-xs font-bold text-[var(--bm-ink)]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  onClose();
                }}
                className="flex-1 h-10 rounded-xl bg-rose-600 text-white text-xs font-bold"
              >
                Confirm Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
