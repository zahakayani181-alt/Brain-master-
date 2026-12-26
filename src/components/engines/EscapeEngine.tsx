import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { EscapeConfig, EscapeHotspot } from '../../types/game';
import { IconArt } from '../IconArt';
import { soundEngine } from '../../audio/soundEngine';

interface Props {
  config: EscapeConfig;
  hintLevel: number;
  onWin: () => void;
  onWrong: (msg?: string) => void;
}

interface InvItem {
  id: string;
  icon: string;
  name: string;
  color?: string;
}

export const EscapeEngine: React.FC<Props> = ({ config, hintLevel, onWin, onWrong }) => {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [inventory, setInventory] = useState<InvItem[]>([]);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('Tap objects around the room to search for clues.');
  const [codeModal, setCodeModal] = useState<EscapeHotspot | null>(null);
  const [codeInput, setCodeInput] = useState('');

  const handleHotspot = (hs: EscapeHotspot) => {
    const isOpened = openedIds.includes(hs.id);

    // If locked by item requirement
    if (hs.requiresItem && !isOpened) {
      if (selectedItemId === hs.requiresItem) {
        soundEngine.playUnlock();
        setInventory((inv) => inv.filter((i) => i.id !== hs.requiresItem));
        setSelectedItemId(null);
        setOpenedIds((prev) => [...prev, hs.id]);
        if (hs.givesItem) {
          setInventory((inv) => [...inv, hs.givesItem!]);
          setSelectedItemId(hs.givesItem.id);
          setMessage(`Unlocked ${hs.label}! Found ${hs.givesItem.name}.`);
        } else if (hs.givesClue) {
          setMessage(hs.givesClue);
        }
        if (hs.isExit) {
          setMessage('Door unlocked! Escaping...');
          setTimeout(() => onWin(), 520);
        }
        return;
      } else {
        soundEngine.playClick();
        const hasNeeded = inventory.some((i) => i.id === hs.requiresItem);
        setMessage(
          hasNeeded
            ? `Select the right tool from your tray below first!`
            : `The ${hs.label} is locked. Search the room for a tool or key.`
        );
        return;
      }
    }

    // If locked by keypad code
    if (hs.requiresCode && !isOpened) {
      soundEngine.playClick();
      setCodeModal(hs);
      setCodeInput('');
      return;
    }

    // Normal inspect / collect
    if (!isOpened) {
      soundEngine.playPop();
      if (hs.givesItem) {
        setOpenedIds((prev) => [...prev, hs.id]);
        setInventory((inv) => [...inv, hs.givesItem!]);
        setSelectedItemId(hs.givesItem.id);
        setMessage(`Found ${hs.givesItem.name}! Tap the tray item to use it.`);
        return;
      }
      if (hs.givesClue) {
        setMessage(hs.givesClue);
        return;
      }
    }

    if (hs.givesClue) {
      setMessage(hs.givesClue);
    } else if (hs.isExit && isOpened) {
      onWin();
    } else {
      setMessage(`Nothing else inside the ${hs.label}.`);
    }
  };

  const submitCode = () => {
    if (!codeModal) return;
    if (codeInput === codeModal.requiresCode) {
      soundEngine.playUnlock();
      setOpenedIds((prev) => [...prev, codeModal.id]);
      if (codeModal.givesItem) {
        setInventory((inv) => [...inv, codeModal.givesItem!]);
        setSelectedItemId(codeModal.givesItem.id);
        setMessage(`Code accepted! Got ${codeModal.givesItem.name}.`);
      }
      setCodeModal(null);
    } else {
      onWrong('Wrong safe code! Check the clues in the room.');
      setCodeInput('');
    }
  };

  return (
    <div className="flex flex-col w-full h-full items-center justify-center gap-2.5">
      {/* Clue / feedback strip */}
      <div className="w-full max-w-[360px] min-h-[38px] px-3 py-1.5 rounded-xl bm-card-alt text-xs font-medium text-center flex items-center justify-center text-[var(--bm-ink)]">
        {message}
      </div>

      {/* Escape Room Stage */}
      <div
        className="relative w-full max-w-[360px] aspect-[4/3.9] rounded-3xl overflow-hidden border-2 border-black/15 shadow-inner"
        style={{ backgroundColor: config.wallColor }}
      >
        {/* Floor */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[36%] border-t-4 border-black/15"
          style={{ backgroundColor: config.floorColor }}
        />

        {/* Room Hotspots */}
        {config.hotspots.map((hs) => {
          const isOpened = openedIds.includes(hs.id);
          const pos = isOpened && hs.moveTo ? hs.moveTo : { x: hs.x, y: hs.y };
          const icon = isOpened && hs.opensIcon ? hs.opensIcon : hs.icon;
          const hintNext =
            hintLevel >= 2 && !isOpened && (Boolean(hs.givesItem) || Boolean(hs.requiresCode) || Boolean(hs.isExit));

          return (
            <button
              key={hs.id}
              type="button"
              onClick={() => handleHotspot(hs)}
              className="absolute flex flex-col items-center justify-center transition-all duration-300 active:scale-95 focus:outline-none"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: hs.isExit ? 10 : 20,
              }}
            >
              {hintNext && (
                <span className="pointer-events-none absolute inset-[-8px] rounded-full border-4 border-amber-400 animate-bm-pulse-ring" />
              )}
              <IconArt name={icon} size={hs.size} color={hs.color} />
              <span className="mt-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/50 text-white whitespace-nowrap">
                {hs.label}
                {(hs.requiresItem || hs.requiresCode) && !isOpened && ' 🔒'}
              </span>
            </button>
          );
        })}

        {/* Safe Keypad Overlay */}
        {codeModal && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-4 z-40">
            <div className="w-full max-w-[240px] bm-card rounded-3xl p-4 flex flex-col gap-3 animate-bm-pop">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-display font-bold text-sm text-[var(--bm-ink)]">
                  <Lock className="w-4 h-4 text-amber-500" />
                  <span>{codeModal.label}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setCodeModal(null)}
                  className="p-1 rounded-lg hover:bg-black/5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="h-10 rounded-xl bg-slate-900 text-emerald-400 font-mono-num font-bold text-xl tracking-[0.35em] flex items-center justify-center">
                {codeInput || '---'}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {['1','2','3','4','5','6','7','8','9','C','0','OK'].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      if (k === 'C') setCodeInput('');
                      else if (k === 'OK') submitCode();
                      else setCodeInput((prev) => (prev.length < 4 ? prev + k : prev));
                    }}
                    className={`h-10 rounded-xl font-mono-num font-bold text-sm active:scale-95 ${
                      k === 'OK'
                        ? 'bg-[var(--bm-success)] text-white'
                        : 'bm-card-alt text-[var(--bm-ink)]'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Inventory Tray */}
      <div className="w-full max-w-[360px] flex items-center gap-2 px-3 py-2 rounded-2xl bm-card min-h-[60px]">
        <span className="text-[11px] font-bold text-[var(--bm-ink-muted)] shrink-0">Bag:</span>
        {inventory.length === 0 ? (
          <span className="text-xs text-[var(--bm-ink-muted)]">Empty</span>
        ) : (
          inventory.map((item) => {
            const active = selectedItemId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItemId(active ? null : item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border-2 transition-all active:scale-95 ${
                  active
                    ? 'border-[var(--bm-secondary)] bg-sky-50 shadow-sm'
                    : 'border-transparent bg-[var(--bm-surface-alt)]'
                }`}
              >
                <IconArt name={item.icon} size={28} color={item.color} />
                <span className="text-xs font-bold text-[var(--bm-ink)]">{item.name}</span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
