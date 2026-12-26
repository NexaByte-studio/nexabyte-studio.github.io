import React from 'react';

interface LogoProps {
  variant?: 'full' | 'icon';
  theme?: 'dark' | 'light';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  theme = 'dark',
  className = '',
}) => {
  const isLight = theme === 'light';
  const gradId = `nb-grad-${theme}-${variant}`;
  const diagId = `nb-diag-${theme}-${variant}`;

  const icon = (
    <svg
      viewBox="0 0 64 64"
      className={variant === 'icon' ? `h-10 w-10 ${className}` : 'h-9 w-9 shrink-0'}
      role="img"
      aria-label="NexByte Studio icon"
    >
      <defs>
        <linearGradient id={gradId} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          {isLight ? (
            <>
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#080D1B" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#36C9FF" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </>
          )}
        </linearGradient>
        <linearGradient id={diagId} x1="18" y1="12" x2="46" y2="52" gradientUnits="userSpaceOnUse">
          {isLight ? (
            <>
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#2563EB" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#36C9FF" />
            </>
          )}
        </linearGradient>
      </defs>

      <path
        d="M12 6H52L58 12V52L52 58H12L6 52V12L12 6Z"
        fill={isLight ? '#F1F5F9' : '#0D1426'}
        stroke={isLight ? '#CBD5E1' : '#25334D'}
        strokeWidth="2"
      />
      <rect x="16" y="16" width="8" height="32" fill={`url(#${gradId})`} />
      <rect x="40" y="16" width="8" height="32" fill={`url(#${gradId})`} />
      <polygon points="16,16 24,16 48,48 40,48" fill={`url(#${diagId})`} />

      {/* Digital pixel details */}
      <rect x="16" y="16" width="4" height="4" fill={isLight ? '#36C9FF' : '#FFFFFF'} />
      <rect x="21" y="11" width="3.5" height="3.5" fill={isLight ? '#2563EB' : '#36C9FF'} />
      <rect x="44" y="44" width="4" height="4" fill={isLight ? '#080D1B' : '#36C9FF'} />
      <rect x="39.5" y="49.5" width="3.5" height="3.5" fill={isLight ? '#0EA5E9' : '#2563EB'} />

      {/* Circuit-inspired traces */}
      <path
        d="M30 16H35V22"
        stroke={isLight ? '#0EA5E9' : '#36C9FF'}
        strokeWidth="1.8"
        strokeLinecap="square"
        fill="none"
      />
      <circle cx="35" cy="24.5" r="2" fill={isLight ? '#0EA5E9' : '#36C9FF'} />
      <path
        d="M34 48H29V42"
        stroke={isLight ? '#2563EB' : '#36C9FF'}
        strokeWidth="1.8"
        strokeLinecap="square"
        fill="none"
        opacity="0.9"
      />
      <circle cx="29" cy="39.5" r="2" fill={isLight ? '#080D1B' : '#FFFFFF'} />
    </svg>
  );

  if (variant === 'icon') {
    return icon;
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {icon}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] sm:text-[18px] font-bold tracking-[0.06em] ${
            isLight ? 'text-[#080D1B]' : 'text-white'
          }`}
        >
          NEX
          <span className={isLight ? 'text-[#2563EB]' : 'text-[#36C9FF]'}>BYTE</span>
        </span>
        <span
          className={`mt-1 text-[9.5px] font-semibold tracking-[0.34em] ${
            isLight ? 'text-slate-600' : 'text-[#94A3B8]'
          }`}
        >
          STUDIO
        </span>
      </span>
    </span>
  );
};
