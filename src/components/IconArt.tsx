import React from 'react';

interface IconArtProps {
  name: string;
  size?: number;
  color?: string;
  secondaryColor?: string;
  className?: string;
}

// Hand-crafted colorful 2D/3D-shaded toybox SVG props for crisp offline mobile puzzle scenes
export const IconArt: React.FC<IconArtProps> = ({
  name,
  size = 44,
  color,
  secondaryColor,
  className = '',
}) => {
  const s = size;

  switch (name) {
    case 'apple':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M32 14 C33 8 38 6 42 7 C40 13 36 16 32 15 Z" fill="#10b981" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 15 C32 10 30 7 29 5" fill="none" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 19 C22 14 11 22 12 36 C13 48 22 57 29 56 C31 55.6 32 54.5 32 54.5 C32 54.5 33 55.6 35 56 C42 57 51 48 52 36 C53 22 42 14 32 19 Z" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.8" />
          <ellipse cx="22" cy="30" rx="4" ry="8" transform="rotate(-18 22 30)" fill="white" opacity="0.45" />
        </svg>
      );
    case 'banana':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M46 10 C49 26 42 46 21 53 C14 55 10 51 12 46 C26 42 35 28 38 12 Z" fill={color || '#facc15'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M40 11 L45 9" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 19 C36 31 28 42 18 47" fill="none" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'cherry':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M22 36 C24 20 34 12 40 10 C41 18 44 28 45 37" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
          <path d="M39 11 C46 7 52 10 51 16 C45 17 41 15 39 11 Z" fill="#22c55e" stroke="#0f172a" strokeWidth="2.2" />
          <circle cx="21" cy="43" r="12" fill={color || '#e11d48'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="44" cy="44" r="11" fill={color || '#be123c'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="17" cy="39" r="3" fill="white" opacity="0.6" />
          <circle cx="40" cy="40" r="2.8" fill="white" opacity="0.6" />
        </svg>
      );
    case 'grape':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M32 14 L32 6 M32 11 C38 6 44 8 43 13 C38 14 34 13 32 11 Z" fill="#22c55e" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
          {[[24,23],[32,23],[40,23],[20,32],[28,32],[36,32],[44,32],[24,41],[32,41],[40,41],[28,49],[36,49],[32,55]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="6.3" fill={color || '#7c3aed'} stroke="#0f172a" strokeWidth="2" />
          ))}
        </svg>
      );
    case 'cheese':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M10 30 L48 16 L54 28 L54 49 L10 49 Z" fill={color || '#fbbf24'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M10 30 L54 28" stroke="#0f172a" strokeWidth="2.4" />
          <circle cx="24" cy="40" r="5" fill="#d97706" />
          <circle cx="41" cy="39" r="6" fill="#d97706" />
          <circle cx="33" cy="24" r="3" fill="#f59e0b" />
        </svg>
      );
    case 'mouse':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M10 46 Q4 38 12 34" fill="none" stroke="#f472b6" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="40" cy="22" r="8" fill={color || '#94a3b8'} stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="40" cy="22" r="4" fill="#fbcfe8" />
          <ellipse cx="30" cy="39" rx="18" ry="13" fill={color || '#94a3b8'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="46" cy="36" r="10" fill={color || '#94a3b8'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="49" cy="34" r="2.2" fill="#0f172a" />
          <circle cx="56" cy="38" r="3" fill="#f472b6" stroke="#0f172a" strokeWidth="2" />
          <circle cx="32" cy="22" r="7" fill={color || '#94a3b8'} stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="32" cy="22" r="3.5" fill="#fbcfe8" />
        </svg>
      );
    case 'cat':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M16 28 L14 11 L28 21 L36 21 L50 11 L48 28 C51 33 52 38 51 44 C49 52 41 56 32 56 C23 56 15 52 13 44 C12 38 13 33 16 28 Z" fill={color || '#fb923c'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="18,22 17,15 24,20" fill="#fed7aa" />
          <polygon points="46,22 47,15 40,20" fill="#fed7aa" />
          <circle cx="24" cy="36" r="3.2" fill="#0f172a" />
          <circle cx="40" cy="36" r="3.2" fill="#0f172a" />
          <circle cx="25" cy="35" r="1" fill="white" />
          <circle cx="41" cy="35" r="1" fill="white" />
          <polygon points="29,42 35,42 32,46" fill="#ec4899" />
          <path d="M27 48 Q32 51 37 48" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M9 40 L20 42 M9 45 L20 45 M44 42 L55 40 M44 45 L55 45" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'dog':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <ellipse cx="14" cy="34" rx="7" ry="14" transform="rotate(14 14 34)" fill={secondaryColor || '#92400e'} stroke="#0f172a" strokeWidth="2.6" />
          <ellipse cx="50" cy="34" rx="7" ry="14" transform="rotate(-14 50 34)" fill={secondaryColor || '#92400e'} stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="32" cy="34" r="19" fill={color || '#d97706'} stroke="#0f172a" strokeWidth="2.8" />
          <ellipse cx="32" cy="42" rx="10" ry="8" fill="#fef3c7" />
          <circle cx="24" cy="30" r="3" fill="#0f172a" />
          <circle cx="40" cy="30" r="3" fill="#0f172a" />
          <ellipse cx="32" cy="39" rx="4.5" ry="3.2" fill="#0f172a" />
          <path d="M27 45 Q32 49 37 45" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'fish':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="44,32 58,19 58,45" fill={secondaryColor || '#0284c7'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
          <ellipse cx="28" cy="32" rx="20" ry="14" fill={color || '#38bdf8'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="17" cy="29" r="3.5" fill="white" stroke="#0f172a" strokeWidth="1.8" />
          <circle cx="16" cy="29" r="1.6" fill="#0f172a" />
          <path d="M27 21 Q32 32 27 43" fill="none" stroke="white" strokeWidth="2.5" opacity="0.6" strokeLinecap="round" />
          <path d="M35 23 Q39 32 35 41" fill="none" stroke="white" strokeWidth="2.2" opacity="0.5" strokeLinecap="round" />
        </svg>
      );
    case 'key':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="20" cy="32" r="12" fill={color || '#f59e0b'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="20" cy="32" r="5" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.2" />
          <path d="M32 29 L56 29 L56 35 L50 35 L50 42 L44 42 L44 35 L32 35 Z" fill={color || '#f59e0b'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'lock':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M20 29 V20 C20 12 44 12 44 20 V29" fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          <rect x="13" y="28" width="38" height="28" rx="6" fill={color || '#f59e0b'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="32" cy="40" r="4.2" fill="#0f172a" />
          <rect x="30" y="42" width="4" height="8" rx="2" fill="#0f172a" />
        </svg>
      );
    case 'door':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="14" y="6" width="36" height="54" rx="4" fill={color || '#92400e'} stroke="#0f172a" strokeWidth="3" />
          <rect x="20" y="13" width="24" height="17" rx="2" fill={secondaryColor || '#b45309'} stroke="#0f172a" strokeWidth="2" />
          <rect x="20" y="35" width="24" height="18" rx="2" fill={secondaryColor || '#b45309'} stroke="#0f172a" strokeWidth="2" />
          <circle cx="42" cy="34" r="3.2" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.6" />
        </svg>
      );
    case 'safe':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="10" y="10" width="44" height="44" rx="6" fill={color || '#475569'} stroke="#0f172a" strokeWidth="3" />
          <rect x="16" y="16" width="32" height="32" rx="3" fill="#64748b" stroke="#0f172a" strokeWidth="2" />
          <circle cx="34" cy="32" r="9" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2.4" />
          <circle cx="34" cy="32" r="3" fill="#0f172a" />
          <path d="M34 23 L34 26 M43 32 L40 32 M34 41 L34 38 M25 32 L28 32" stroke="#0f172a" strokeWidth="2" />
          <rect x="13" y="21" width="5" height="6" rx="1" fill="#1e293b" />
          <rect x="13" y="37" width="5" height="6" rx="1" fill="#1e293b" />
        </svg>
      );
    case 'sun':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          {[0,45,90,135,180,225,270,315].map((a)=>(
            <line key={a} x1="32" y1="6" x2="32" y2="14" stroke={color || '#f59e0b'} strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${a} 32 32)`} />
          ))}
          <circle cx="32" cy="32" r="14" fill={color || '#facc15'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="27" cy="30" r="2" fill="#0f172a" />
          <circle cx="37" cy="30" r="2" fill="#0f172a" />
          <path d="M27 36 Q32 40 37 36" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M18 46 H47 C53 46 57 42 57 36 C57 30 53 26 47 26 C46 18 39 14 32 14 C24 14 18 20 17 27 C11 28 7 32 7 37 C7 42 12 46 18 46 Z" fill={color || '#e2e8f0'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case 'moon':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M40 12 A20 20 0 1 0 52 44 A15 15 0 1 1 40 12 Z" fill={color || '#fde047'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case 'star':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="32,6 39,23 58,24 43,36 48,54 32,44 16,54 21,36 6,24 25,23" fill={color || '#fbbf24'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="32,14 36,24 44,25 32,33" fill="white" opacity="0.35" />
        </svg>
      );
    case 'heart':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M32 54 C14 42 8 30 8 22 C8 13 15 8 22 8 C27 8 30 11 32 15 C34 11 37 8 42 8 C49 8 56 13 56 22 C56 30 50 42 32 54 Z" fill={color || '#ff5a5f'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="21" cy="20" r="4" fill="white" opacity="0.4" />
        </svg>
      );
    case 'bulb':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M22 40 C15 35 13 24 20 15 C27 7 37 7 44 15 C51 24 49 35 42 40 L40 46 H24 Z" fill={color || '#fde047'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="24" y="46" width="16" height="6" rx="2" fill="#94a3b8" stroke="#0f172a" strokeWidth="2.4" />
          <rect x="26" y="52" width="12" height="5" rx="2" fill="#64748b" stroke="#0f172a" strokeWidth="2.2" />
          <path d="M27 32 L32 24 L37 32" fill="none" stroke="#d97706" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'candle':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="22" y="26" width="20" height="30" rx="3" fill={color || '#fef3c7'} stroke="#0f172a" strokeWidth="2.6" />
          <line x1="32" y1="26" x2="32" y2="19" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          {secondaryColor !== 'unlit' && (
            <path d="M32 6 C38 14 39 20 32 22 C25 20 26 14 32 6 Z" fill="#f97316" stroke="#0f172a" strokeWidth="2" />
          )}
          <rect x="16" y="54" width="32" height="5" rx="2.5" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
        </svg>
      );
    case 'match':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <line x1="16" y1="50" x2="44" y2="20" stroke="#d97706" strokeWidth="7" strokeLinecap="round" />
          <line x1="16" y1="50" x2="44" y2="20" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" opacity="0.25" />
          <circle cx="46" cy="18" r="7.5" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.5" />
          <path d="M48 6 C54 11 55 16 49 18" fill="#fbbf24" />
        </svg>
      );
    case 'fire':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M32 8 C46 22 50 32 48 43 C46 51 39 56 32 56 C25 56 18 51 16 43 C14 34 19 26 24 22 C24 27 26 30 29 29 C28 21 29 14 32 8 Z" fill={color || '#f97316'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M32 28 C39 36 40 44 32 50 C24 44 25 36 32 28 Z" fill="#fde047" />
        </svg>
      );
    case 'water':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M32 8 C44 26 50 35 50 42 C50 51 42 56 32 56 C22 56 14 51 14 42 C14 35 20 26 32 8 Z" fill={color || '#38bdf8'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M23 39 Q23 47 29 49" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'gem':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="18,12 46,12 56,26 32,54 8,26" fill={color || '#06b6d4'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="18,12 32,26 46,12" fill="white" opacity="0.35" />
          <line x1="8" y1="26" x2="56" y2="26" stroke="#0f172a" strokeWidth="2.2" />
          <line x1="32" y1="26" x2="32" y2="54" stroke="#0f172a" strokeWidth="2" opacity="0.5" />
        </svg>
      );
    case 'crown':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="10,48 8,20 22,32 32,14 42,32 56,20 54,48" fill={color || '#fbbf24'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="10" y="46" width="44" height="8" rx="3" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="32" cy="36" r="4" fill="#ef4444" stroke="#0f172a" strokeWidth="1.8" />
        </svg>
      );
    case 'gift':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="12" y="24" width="40" height="32" rx="4" fill={color || '#ff5a5f'} stroke="#0f172a" strokeWidth="2.8" />
          <rect x="9" y="18" width="46" height="10" rx="3" fill={color || '#ff7176'} stroke="#0f172a" strokeWidth="2.6" />
          <rect x="28" y="18" width="8" height="38" fill="#fbbf24" stroke="#0f172a" strokeWidth="2" />
          <path d="M32 18 C22 6 16 14 28 18 Z M32 18 C42 6 48 14 36 18 Z" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.2" />
        </svg>
      );
    case 'bomb':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M39 18 C44 12 49 12 52 16" fill="none" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="53" cy="15" r="4.5" fill="#facc15" stroke="#ef4444" strokeWidth="2" />
          <rect x="26" y="14" width="12" height="7" rx="2" fill="#475569" stroke="#0f172a" strokeWidth="2.4" />
          <circle cx="32" cy="37" r="19" fill={color || '#1e293b'} stroke="#0f172a" strokeWidth="3" />
          <circle cx="24" cy="29" r="5" fill="white" opacity="0.28" />
        </svg>
      );
    case 'balloon':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M32 46 Q30 53 34 59" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="32" cy="26" rx="16" ry="20" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.8" />
          <polygon points="28,45 36,45 32,50" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="25" cy="19" rx="4" ry="7" transform="rotate(-15 25 19)" fill="white" opacity="0.45" />
        </svg>
      );
    case 'anchor':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="14" r="6" fill="none" stroke={color || '#334155'} strokeWidth="4.5" />
          <line x1="32" y1="20" x2="32" y2="52" stroke={color || '#334155'} strokeWidth="5.5" strokeLinecap="round" />
          <line x1="20" y1="27" x2="44" y2="27" stroke={color || '#334155'} strokeWidth="5" strokeLinecap="round" />
          <path d="M14 40 C14 52 24 55 32 55 C40 55 50 52 50 40" fill="none" stroke={color || '#334155'} strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );
    case 'tree':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="27" y="40" width="10" height="18" rx="2" fill="#92400e" stroke="#0f172a" strokeWidth="2.4" />
          <circle cx="32" cy="24" r="15" fill={color || '#22c55e'} stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="21" cy="31" r="11" fill={color || '#16a34a'} stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="43" cy="31" r="11" fill={color || '#16a34a'} stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="32" cy="29" r="12" fill={color || '#22c55e'} />
        </svg>
      );
    case 'leaf':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M12 52 C14 24 30 12 54 12 C52 38 38 52 12 52 Z" fill={color || '#22c55e'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M14 50 L42 22" stroke="#14532d" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'flower':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <line x1="32" y1="34" x2="32" y2="57" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
          {[0,60,120,180,240,300].map((a)=>(
            <ellipse key={a} cx="32" cy="17" rx="7" ry="10" fill={color || '#f472b6'} stroke="#0f172a" strokeWidth="2.2" transform={`rotate(${a} 32 29)`} />
          ))}
          <circle cx="32" cy="29" r="8" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.4" />
        </svg>
      );
    case 'mushroom':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="23" y="34" width="18" height="22" rx="5" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.6" />
          <path d="M9 36 C9 16 55 16 55 36 Z" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="24" cy="26" r="4" fill="white" />
          <circle cx="40" cy="25" r="3.5" fill="white" />
          <circle cx="32" cy="20" r="2.8" fill="white" />
        </svg>
      );
    case 'rock':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M10 48 L16 26 L34 18 L50 28 L54 48 Z" fill={color || '#94a3b8'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M16 26 L34 29 L50 28" fill="none" stroke="#64748b" strokeWidth="2.4" />
        </svg>
      );
    case 'box':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="11" y="18" width="42" height="36" rx="4" fill={color || '#d97706'} stroke="#0f172a" strokeWidth="2.8" />
          <rect x="8" y="12" width="48" height="10" rx="3" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.6" />
          <line x1="32" y1="12" x2="32" y2="54" stroke="#92400e" strokeWidth="3" />
        </svg>
      );
    case 'chest':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M10 28 C10 14 54 14 54 28 V52 H10 Z" fill={color || '#92400e'} stroke="#0f172a" strokeWidth="2.8" />
          <line x1="10" y1="30" x2="54" y2="30" stroke="#fbbf24" strokeWidth="5" />
          <rect x="27" y="25" width="10" height="12" rx="2" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.2" />
          <circle cx="32" cy="31" r="2" fill="#0f172a" />
        </svg>
      );
    case 'drawer':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="10" y="12" width="44" height="40" rx="4" fill={color || '#b45309'} stroke="#0f172a" strokeWidth="2.8" />
          <line x1="10" y1="32" x2="54" y2="32" stroke="#0f172a" strokeWidth="2.4" />
          <rect x="24" y="20" width="16" height="4" rx="2" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />
          <rect x="24" y="40" width="16" height="4" rx="2" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />
        </svg>
      );
    case 'rug':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="6" y="20" width="52" height="24" rx="4" fill={color || '#e11d48'} stroke="#0f172a" strokeWidth="2.6" />
          <rect x="12" y="25" width="40" height="14" rx="2" fill="none" stroke="#fef08a" strokeWidth="2.5" strokeDasharray="5 3" />
          <path d="M6 24 L2 24 M6 32 L2 32 M6 40 L2 40 M58 24 L62 24 M58 32 L62 32 M58 40 L62 40" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'vent':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="10" y="16" width="44" height="32" rx="4" fill={color || '#94a3b8'} stroke="#0f172a" strokeWidth="2.8" />
          {[24,32,40].map((y)=>(
            <line key={y} x1="16" y1={y} x2="48" y2={y} stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          ))}
          <circle cx="15" cy="21" r="1.8" fill="#0f172a" />
          <circle cx="49" cy="21" r="1.8" fill="#0f172a" />
          <circle cx="15" cy="43" r="1.8" fill="#0f172a" />
          <circle cx="49" cy="43" r="1.8" fill="#0f172a" />
        </svg>
      );
    case 'switch':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="18" y="10" width="28" height="44" rx="5" fill={color || '#f1f5f9'} stroke="#0f172a" strokeWidth="2.8" />
          <rect x="25" y="20" width="14" height="24" rx="3" fill={secondaryColor === 'on' ? '#22c55e' : '#cbd5e1'} stroke="#0f172a" strokeWidth="2.2" />
          <line x1="25" y1="32" x2="39" y2="32" stroke="#0f172a" strokeWidth="2" />
        </svg>
      );
    case 'screwdriver':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <line x1="30" y1="34" x2="52" y2="12" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <path d="M12 42 L22 52 L34 38 L26 30 Z" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case 'magnet':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M16 14 V34 C16 44 23 52 32 52 C41 52 48 44 48 34 V14 H38 V34 C38 38 35 42 32 42 C29 42 26 38 26 34 V14 Z" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="16" y="14" width="10" height="9" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.4" />
          <rect x="38" y="14" width="10" height="9" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2.4" />
        </svg>
      );
    case 'battery':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="26" y="8" width="12" height="6" rx="2" fill="#64748b" stroke="#0f172a" strokeWidth="2.2" />
          <rect x="18" y="14" width="28" height="42" rx="5" fill={color || '#10b981'} stroke="#0f172a" strokeWidth="2.8" />
          <polygon points="35,23 25,36 32,36 29,48 39,34 32,34" fill="#fef08a" stroke="#0f172a" strokeWidth="1.5" />
        </svg>
      );
    case 'book':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="14" y="10" width="36" height="44" rx="4" fill={color || '#3b82f6'} stroke="#0f172a" strokeWidth="2.8" />
          <rect x="14" y="42" width="36" height="10" rx="2" fill="#fef3c7" stroke="#0f172a" strokeWidth="2" />
          <line x1="22" y1="10" x2="22" y2="52" stroke="#1e3a8a" strokeWidth="3" />
          <line x1="28" y1="22" x2="43" y2="22" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        </svg>
      );
    case 'clock':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="32" r="22" fill={color || '#ffffff'} stroke="#0f172a" strokeWidth="3" />
          <circle cx="32" cy="32" r="18" fill="none" stroke="#e2e8f0" strokeWidth="2" />
          <line x1="32" y1="32" x2="32" y2="18" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="32" y1="32" x2="43" y2="34" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="32" r="3" fill="#0f172a" />
        </svg>
      );
    case 'egg':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <ellipse cx="32" cy="35" rx="16" ry="21" fill={color || '#fef3c7'} stroke="#0f172a" strokeWidth="2.8" />
          <path d="M22 24 C23 20 26 18 28 19" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'bird':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="48,26 59,30 48,34" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="30" cy="32" r="18" fill={color || '#38bdf8'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="38" cy="27" r="3" fill="#0f172a" />
          <path d="M18 32 Q25 41 34 33" fill={secondaryColor || '#0284c7'} stroke="#0f172a" strokeWidth="2.2" />
          <path d="M25 50 L25 56 M34 50 L34 56" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'frog':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="20" cy="20" r="8" fill={color || '#22c55e'} stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="44" cy="20" r="8" fill={color || '#22c55e'} stroke="#0f172a" strokeWidth="2.6" />
          <ellipse cx="32" cy="37" rx="22" ry="15" fill={color || '#22c55e'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="20" cy="19" r="3" fill="#0f172a" />
          <circle cx="44" cy="19" r="3" fill="#0f172a" />
          <path d="M20 40 Q32 48 44 40" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <ellipse cx="19" cy="24" rx="13" ry="11" fill={color || '#f472b6'} stroke="#0f172a" strokeWidth="2.4" />
          <ellipse cx="45" cy="24" rx="13" ry="11" fill={color || '#f472b6'} stroke="#0f172a" strokeWidth="2.4" />
          <ellipse cx="21" cy="41" rx="9" ry="8" fill={secondaryColor || '#fbbf24'} stroke="#0f172a" strokeWidth="2.4" />
          <ellipse cx="43" cy="41" rx="9" ry="8" fill={secondaryColor || '#fbbf24'} stroke="#0f172a" strokeWidth="2.4" />
          <rect x="29" y="16" width="6" height="32" rx="3" fill="#1e293b" />
        </svg>
      );
    case 'bee':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <ellipse cx="24" cy="19" rx="9" ry="6" transform="rotate(-25 24 19)" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="40" cy="19" rx="9" ry="6" transform="rotate(25 40 19)" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="32" cy="34" rx="18" ry="13" fill={color || '#facc15'} stroke="#0f172a" strokeWidth="2.8" />
          <line x1="25" y1="22" x2="25" y2="46" stroke="#0f172a" strokeWidth="5" />
          <line x1="36" y1="22" x2="36" y2="46" stroke="#0f172a" strokeWidth="5" />
          <circle cx="19" cy="31" r="2.2" fill="#0f172a" />
        </svg>
      );
    case 'duck':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M12 36 C12 24 22 22 28 28 C34 18 50 18 50 31 C50 42 40 50 28 50 C18 50 12 45 12 36 Z" fill={color || '#facc15'} stroke="#0f172a" strokeWidth="2.6" />
          <polygon points="49,26 59,28 49,33" fill="#f97316" stroke="#0f172a" strokeWidth="2" />
          <circle cx="43" cy="25" r="2.3" fill="#0f172a" />
        </svg>
      );
    case 'owl':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <ellipse cx="32" cy="36" rx="19" ry="21" fill={color || '#92400e'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="24" cy="28" r="8" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.2" />
          <circle cx="40" cy="28" r="8" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.2" />
          <circle cx="24" cy="28" r="3" fill="#0f172a" />
          <circle cx="40" cy="28" r="3" fill="#0f172a" />
          <polygon points="28,34 36,34 32,41" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.8" />
        </svg>
      );
    case 'rocket':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="26,48 38,48 32,60" fill="#f97316" stroke="#0f172a" strokeWidth="2" />
          <polygon points="18,36 10,48 22,46" fill="#ef4444" stroke="#0f172a" strokeWidth="2.2" />
          <polygon points="46,36 54,48 42,46" fill="#ef4444" stroke="#0f172a" strokeWidth="2.2" />
          <path d="M32 6 C44 18 46 34 44 48 H20 C18 34 20 18 32 6 Z" fill={color || '#f8fafc'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="32" cy="28" r="6.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.4" />
        </svg>
      );
    case 'planet':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="32" r="16" fill={color || '#fb923c'} stroke="#0f172a" strokeWidth="2.8" />
          <ellipse cx="32" cy="32" rx="28" ry="8" transform="rotate(-18 32 32)" fill="none" stroke="#fde047" strokeWidth="4.5" />
          <ellipse cx="32" cy="32" rx="28" ry="8" transform="rotate(-18 32 32)" fill="none" stroke="#0f172a" strokeWidth="1.8" />
        </svg>
      );
    case 'ufo':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M20 30 C20 16 44 16 44 30 Z" fill="#bae6fd" stroke="#0f172a" strokeWidth="2.6" />
          <ellipse cx="32" cy="35" rx="24" ry="10" fill={color || '#94a3b8'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="18" cy="35" r="2.8" fill="#fde047" />
          <circle cx="32" cy="38" r="2.8" fill="#4ade80" />
          <circle cx="46" cy="35" r="2.8" fill="#fde047" />
        </svg>
      );
    case 'car':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M16 32 L22 18 H42 L48 32 H56 V44 H8 V32 Z" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="24" y="22" width="16" height="9" rx="2" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
          <circle cx="19" cy="45" r="6.5" fill="#1e293b" stroke="#0f172a" strokeWidth="2.2" />
          <circle cx="45" cy="45" r="6.5" fill="#1e293b" stroke="#0f172a" strokeWidth="2.2" />
          <circle cx="19" cy="45" r="2.2" fill="#e2e8f0" />
          <circle cx="45" cy="45" r="2.2" fill="#e2e8f0" />
        </svg>
      );
    case 'boat':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <line x1="30" y1="12" x2="30" y2="38" stroke="#78350f" strokeWidth="4" />
          <polygon points="32,12 52,32 32,32" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M8 38 H56 L48 52 H16 Z" fill={color || '#b45309'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'house':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="32,10 8,30 56,30" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="14" y="30" width="36" height="26" rx="2" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.8" />
          <rect x="27" y="40" width="10" height="16" fill="#92400e" stroke="#0f172a" strokeWidth="2.2" />
          <rect x="19" y="35" width="7" height="7" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.8" />
        </svg>
      );
    case 'tent':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="32,12 8,50 56,50" fill={color || '#f97316'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="32,26 24,50 40,50" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
        </svg>
      );
    case 'cake':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <line x1="32" y1="14" x2="32" y2="26" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="11" r="4" fill="#fbbf24" />
          <rect x="12" y="26" width="40" height="28" rx="5" fill={color || '#f472b6'} stroke="#0f172a" strokeWidth="2.8" />
          <path d="M12 36 Q18 42 24 36 Q32 42 40 36 Q46 42 52 36" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'pizza':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="32,10 54,50 10,50" fill={color || '#facc15'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M10 50 Q32 58 54 50" fill="none" stroke="#d97706" strokeWidth="8" strokeLinecap="round" />
          <circle cx="30" cy="32" r="4" fill="#ef4444" />
          <circle cx="24" cy="43" r="4" fill="#ef4444" />
          <circle cx="39" cy="41" r="4" fill="#ef4444" />
        </svg>
      );
    case 'donut':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="32" r="21" fill="#d97706" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="32" cy="32" r="18" fill={color || '#f472b6'} />
          <circle cx="32" cy="32" r="7" fill="#fff" stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="22" cy="24" r="2" fill="#fde047" />
          <circle cx="42" cy="25" r="2" fill="#38bdf8" />
          <circle cx="25" cy="43" r="2" fill="#4ade80" />
          <circle cx="40" cy="42" r="2" fill="#fde047" />
        </svg>
      );
    case 'mug':
    case 'cup':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M44 26 H50 C55 26 55 40 50 40 H44" fill="none" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="14" y="18" width="30" height="34" rx="5" fill={color || '#38bdf8'} stroke="#0f172a" strokeWidth="2.8" />
          <ellipse cx="29" cy="20" rx="14" ry="4" fill="#78350f" />
        </svg>
      );
    case 'hat':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M18 38 V20 C18 14 46 14 46 20 V38 Z" fill={color || '#4f46e5'} stroke="#0f172a" strokeWidth="2.8" />
          <rect x="18" y="31" width="28" height="6" fill="#fbbf24" />
          <ellipse cx="32" cy="41" rx="24" ry="7" fill={color || '#4f46e5'} stroke="#0f172a" strokeWidth="2.8" />
        </svg>
      );
    case 'glasses':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="19" cy="34" r="11" fill="#bae6fd" fillOpacity="0.6" stroke="#0f172a" strokeWidth="3.5" />
          <circle cx="45" cy="34" r="11" fill="#bae6fd" fillOpacity="0.6" stroke="#0f172a" strokeWidth="3.5" />
          <path d="M30 33 Q32 29 34 33" fill="none" stroke="#0f172a" strokeWidth="3.5" />
        </svg>
      );
    case 'umbrella':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M32 30 V50 C32 55 24 55 24 50" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <path d="M8 32 C8 14 56 14 56 32 Z" fill={color || '#3b82f6'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'dice':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="12" y="12" width="40" height="40" rx="8" fill={color || '#f8fafc'} stroke="#0f172a" strokeWidth="3" />
          <circle cx="22" cy="22" r="3.8" fill="#0f172a" />
          <circle cx="42" cy="22" r="3.8" fill="#0f172a" />
          <circle cx="32" cy="32" r="3.8" fill="#ef4444" />
          <circle cx="22" cy="42" r="3.8" fill="#0f172a" />
          <circle cx="42" cy="42" r="3.8" fill="#0f172a" />
        </svg>
      );
    case 'bell':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M32 10 C20 10 16 20 16 32 L10 44 H54 L48 32 C48 20 44 10 32 10 Z" fill={color || '#fbbf24'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="32" cy="48" r="6" fill="#d97706" stroke="#0f172a" strokeWidth="2.4" />
        </svg>
      );
    case 'carrot':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M22 10 L32 22 L42 10 M32 8 V22" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
          <polygon points="18,22 46,22 32,56" fill={color || '#f97316'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'pencil':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="12,52 18,36 44,10 54,20 28,46" fill={color || '#facc15'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="12,52 18,36 28,46" fill="#fef3c7" stroke="#0f172a" strokeWidth="2" />
          <polygon points="12,52 15,44 20,49" fill="#0f172a" />
        </svg>
      );
    case 'ring':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="36" r="16" fill="none" stroke={color || '#fbbf24'} strokeWidth="7" />
          <circle cx="32" cy="36" r="19" fill="none" stroke="#0f172a" strokeWidth="2" />
          <polygon points="24,14 32,6 40,14 32,22" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.4" />
        </svg>
      );
    case 'bone':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M18 26 C12 26 10 18 16 16 C22 14 25 20 24 24 H40 C39 20 42 14 48 16 C54 18 52 26 46 26 C52 26 54 34 48 36 C42 38 39 32 40 30 H24 C25 32 22 38 16 36 C10 34 12 26 18 26 Z" fill={color || '#f8fafc'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" transform="translate(0 6)" />
        </svg>
      );
    case 'coin':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="32" r="22" fill={color || '#fbbf24'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="32" cy="32" r="15" fill="none" stroke="#b45309" strokeWidth="2.4" />
          <text x="32" y="39" textAnchor="middle" fontSize="20" fontWeight="800" fill="#92400e">$</text>
        </svg>
      );
    case 'ghost':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M16 52 V28 C16 16 48 16 48 28 V52 L41 47 L32 53 L23 47 Z" fill={color || '#f8fafc'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="25" cy="29" r="3" fill="#0f172a" />
          <circle cx="39" cy="29" r="3" fill="#0f172a" />
        </svg>
      );
    case 'robot':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <line x1="32" y1="8" x2="32" y2="18" stroke="#0f172a" strokeWidth="3" />
          <circle cx="32" cy="8" r="4" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
          <rect x="14" y="18" width="36" height="32" rx="8" fill={color || '#94a3b8'} stroke="#0f172a" strokeWidth="2.8" />
          <rect x="20" y="27" width="24" height="10" rx="4" fill="#1e293b" />
          <circle cx="27" cy="32" r="3" fill="#38bdf8" />
          <circle cx="37" cy="32" r="3" fill="#38bdf8" />
          <line x1="25" y1="43" x2="39" y2="43" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'lamp':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="20,12 44,12 52,32 12,32" fill={color || '#fbbf24'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="32" y1="32" x2="32" y2="52" stroke="#475569" strokeWidth="5" />
          <rect x="20" y="50" width="24" height="6" rx="3" fill="#475569" stroke="#0f172a" strokeWidth="2" />
        </svg>
      );
    case 'painting':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="10" y="14" width="44" height="36" rx="4" fill="#b45309" stroke="#0f172a" strokeWidth="2.8" />
          <rect x="16" y="20" width="32" height="24" fill="#bae6fd" stroke="#0f172a" strokeWidth="1.8" />
          <polygon points="16,44 28,28 40,44" fill="#22c55e" />
          <circle cx="40" cy="27" r="4" fill="#fbbf24" />
        </svg>
      );
    case 'shield':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M32 8 L52 16 V32 C52 46 42 53 32 58 C22 53 12 46 12 32 V16 Z" fill={color || '#3b82f6'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M32 16 L44 21 V32 C44 41 38 46 32 50" fill="white" opacity="0.25" />
        </svg>
      );
    case 'trophy':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M18 14 H46 V28 C46 38 39 42 32 42 C25 42 18 38 18 28 Z" fill={color || '#fbbf24'} stroke="#0f172a" strokeWidth="2.6" />
          <path d="M18 18 H10 C10 28 14 30 18 30 M46 18 H54 C54 28 50 30 46 30" fill="none" stroke="#f59e0b" strokeWidth="4" />
          <rect x="28" y="42" width="8" height="8" fill="#d97706" stroke="#0f172a" strokeWidth="2" />
          <rect x="20" y="50" width="24" height="6" rx="2" fill="#92400e" stroke="#0f172a" strokeWidth="2" />
        </svg>
      );
    case 'gear':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="32" r="18" fill={color || '#64748b'} stroke="#0f172a" strokeWidth="2.6" />
          {[0,45,90,135,180,225,270,315].map((a)=>(
            <rect key={a} x="28" y="6" width="8" height="9" rx="2" fill={color || '#64748b'} stroke="#0f172a" strokeWidth="2" transform={`rotate(${a} 32 32)`} />
          ))}
          <circle cx="32" cy="32" r="8" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.4" />
        </svg>
      );
    case 'umbrella-open':
    case 'flag':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <line x1="16" y1="10" x2="16" y2="56" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="18,12 52,20 18,32" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case 'shell':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M12 40 C12 18 52 18 52 40 L42 52 H22 Z" fill={color || '#fda4af'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M32 52 V22 M22 50 L20 26 M42 50 L44 26" stroke="#e11d48" strokeWidth="2" opacity="0.55" />
        </svg>
      );
    case 'lightning':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="36,6 14,34 30,34 26,58 50,28 34,28" fill={color || '#facc15'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'music':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M24 44 V18 L48 12 V38" fill="none" stroke={color || '#7c3aed'} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="45" r="7" fill={color || '#7c3aed'} stroke="#0f172a" strokeWidth="2.4" />
          <circle cx="43" cy="39" r="7" fill={color || '#7c3aed'} stroke="#0f172a" strokeWidth="2.4" />
        </svg>
      );
    case 'magnifier':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <line x1="39" y1="39" x2="54" y2="54" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
          <circle cx="28" cy="28" r="16" fill="#e0f2fe" stroke="#0f172a" strokeWidth="3.2" />
          <path d="M21 23 A8 8 0 0 1 28 18" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'scissors':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <line x1="20" y1="40" x2="50" y2="14" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="20" y1="24" x2="50" y2="50" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <circle cx="16" cy="22" r="7" fill="none" stroke={color || '#ef4444'} strokeWidth="4" />
          <circle cx="16" cy="42" r="7" fill="none" stroke={color || '#ef4444'} strokeWidth="4" />
        </svg>
      );
    case 'window':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="12" y="12" width="40" height="40" rx="4" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
          <line x1="32" y1="12" x2="32" y2="52" stroke="#0f172a" strokeWidth="3" />
          <line x1="12" y1="32" x2="52" y2="32" stroke="#0f172a" strokeWidth="3" />
        </svg>
      );
    case 'skull':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M16 32 C16 14 48 14 48 32 C48 41 44 45 41 47 V54 H23 V47 C20 45 16 41 16 32 Z" fill={color || '#f8fafc'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="25" cy="31" r="5" fill="#0f172a" />
          <circle cx="39" cy="31" r="5" fill="#0f172a" />
          <polygon points="32,37 29,43 35,43" fill="#0f172a" />
        </svg>
      );
    case 'shoe':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M10 42 V24 L26 26 L36 36 L52 38 C56 38 56 46 52 46 H10 Z" fill={color || '#ef4444'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="10" y="42" width="44" height="5" rx="2" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
        </svg>
      );
    case 'pillow':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M12 18 Q32 23 52 18 Q48 32 52 46 Q32 41 12 46 Q16 32 12 18 Z" fill={color || '#a78bfa'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'hourglass':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="16" y="8" width="32" height="6" rx="2" fill="#92400e" stroke="#0f172a" strokeWidth="2.4" />
          <rect x="16" y="50" width="32" height="6" rx="2" fill="#92400e" stroke="#0f172a" strokeWidth="2.4" />
          <path d="M20 14 H44 L34 32 L44 50 H20 L30 32 Z" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="24,48 40,48 32,37" fill="#f59e0b" />
        </svg>
      );
    case 'camera':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="8" y="20" width="48" height="32" rx="6" fill={color || '#334155'} stroke="#0f172a" strokeWidth="2.8" />
          <polygon points="22,20 26,12 38,12 42,20" fill="#475569" stroke="#0f172a" strokeWidth="2.4" />
          <circle cx="32" cy="36" r="10" fill="#bae6fd" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="32" cy="36" r="5" fill="#1e293b" />
        </svg>
      );
    case 'jar':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="20" y="10" width="24" height="8" rx="2" fill="#94a3b8" stroke="#0f172a" strokeWidth="2.4" />
          <rect x="14" y="18" width="36" height="36" rx="8" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.8" />
          <rect x="18" y="34" width="28" height="16" rx="4" fill={color || '#fbbf24'} opacity="0.85" />
        </svg>
      );
    case 'acorn':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M16 30 C16 50 32 56 32 56 C32 56 48 50 48 30 Z" fill={color || '#d97706'} stroke="#0f172a" strokeWidth="2.6" />
          <path d="M12 30 C12 16 52 16 52 30 Z" fill="#78350f" stroke="#0f172a" strokeWidth="2.6" />
          <line x1="32" y1="16" x2="32" y2="8" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'phone':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="18" y="8" width="28" height="48" rx="5" fill={color || '#334155'} stroke="#0f172a" strokeWidth="2.8" />
          <rect x="22" y="14" width="20" height="32" rx="2" fill="#bae6fd" />
          <circle cx="32" cy="51" r="2.2" fill="#cbd5e1" />
        </svg>
      );
    case 'mountain':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="32,12 6,52 58,52" fill={color || '#64748b'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="32,12 22,28 32,24 42,28" fill="#f8fafc" />
        </svg>
      );
    case 'planet-earth':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="32" r="21" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M18 24 C24 20 30 28 24 36 C19 42 15 36 18 24 Z M38 22 C46 24 48 34 40 42 C34 40 34 30 38 22 Z" fill="#22c55e" />
        </svg>
      );
    case 'cookie':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="32" r="21" fill={color || '#d97706'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="24" cy="24" r="3.5" fill="#451a03" />
          <circle cx="39" cy="27" r="3" fill="#451a03" />
          <circle cx="26" cy="40" r="3.2" fill="#451a03" />
          <circle cx="40" cy="42" r="2.8" fill="#451a03" />
        </svg>
      );
    case 'ice':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="12" y="14" width="40" height="36" rx="8" fill={color || '#bae6fd'} stroke="#0f172a" strokeWidth="2.8" />
          <path d="M20 22 L32 22 M20 29 L26 29" stroke="white" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'basket':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M18 28 C18 12 46 12 46 28" fill="none" stroke="#92400e" strokeWidth="4" />
          <path d="M10 28 H54 L48 52 H16 Z" fill={color || '#d97706'} stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="16" y1="38" x2="48" y2="38" stroke="#92400e" strokeWidth="2.4" />
        </svg>
      );
    case 'magnet-bar':
    case 'feather':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M14 52 C14 34 32 10 52 10 C48 28 34 44 14 52 Z" fill={color || '#38bdf8'} stroke="#0f172a" strokeWidth="2.6" />
          <line x1="14" y1="52" x2="46" y2="16" stroke="#f8fafc" strokeWidth="2.5" />
        </svg>
      );
    case 'spider':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M20 28 L8 18 M20 34 L6 34 M20 40 L8 50 M44 28 L56 18 M44 34 L58 34 M44 40 L56 50" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="32" cy="34" r="12" fill={color || '#1e293b'} stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="28" cy="31" r="2.2" fill="#ef4444" />
          <circle cx="36" cy="31" r="2.2" fill="#ef4444" />
        </svg>
      );
    case 'sponge':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="10" y="18" width="44" height="30" rx="6" fill={color || '#fde047'} stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="22" cy="29" r="3" fill="#ca8a04" />
          <circle cx="39" cy="27" r="4" fill="#ca8a04" />
          <circle cx="32" cy="40" r="3.2" fill="#ca8a04" />
        </svg>
      );
    case 'door-open':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <rect x="14" y="6" width="36" height="54" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="14,6 32,12 32,56 14,60" fill={color || '#92400e'} stroke="#0f172a" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="27" cy="35" r="2.5" fill="#fbbf24" />
        </svg>
      );
    case 'brain':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <path d="M20 44 C10 42 8 28 16 24 C16 14 28 10 32 18 C36 10 48 14 48 24 C56 28 54 42 44 44 C42 52 34 52 32 46 C30 52 22 52 20 44 Z" fill={color || '#fb7185'} stroke="#0f172a" strokeWidth="2.6" />
          <line x1="32" y1="18" x2="32" y2="46" stroke="#be123c" strokeWidth="2" />
        </svg>
      );
    case 'medal':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <polygon points="18,8 30,8 36,28 24,28" fill="#ef4444" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="46,8 34,8 28,28 40,28" fill="#3b82f6" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="40" r="16" fill={color || '#fbbf24'} stroke="#0f172a" strokeWidth="2.8" />
          <polygon points="32,30 35,37 42,37 36,41 38,48 32,44 26,48 28,41 22,37 29,37" fill="#fef08a" stroke="#92400e" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 'sun-glasses':
    case 'star-badge':
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" className={className}>
          <circle cx="32" cy="32" r="20" fill={color || '#94a3b8'} stroke="#0f172a" strokeWidth="2.6" />
          <text x="32" y="38" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0f172a">
            {name.slice(0, 2).toUpperCase()}
          </text>
        </svg>
      );
  }
};
