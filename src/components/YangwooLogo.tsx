import React from 'react';

interface YangwooLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

export const YangwooLogo: React.FC<YangwooLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const isLight = variant === 'light';
  const primaryFill = isLight ? '#FFFFFF' : '#0B1F3A';
  const accentFill = '#C59B27';
  const dividerColor = isLight ? 'bg-white/25' : 'bg-slate-300';
  const enColor = isLight ? 'text-white' : 'text-[#0B1F3A]';
  const koColor = isLight ? 'text-slate-200' : 'text-slate-700';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      {/* Bespoke Geometric Architectural CI Symbol: Twin Structural Towers + Bridging Span (Y & W motif) */}
      <svg
        width={compact ? 30 : 34}
        height={compact ? 30 : 34}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural frame */}
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="4"
          stroke={isLight ? 'rgba(255,255,255,0.28)' : 'rgba(11,31,58,0.18)'}
          strokeWidth="1.5"
        />
        {/* Left rising structural pillar */}
        <path d="M9 30V11L15 15.5V30H9Z" fill={primaryFill} />
        {/* Center intersecting Y/W architectural truss */}
        <path d="M17.5 30V18.5L23 13V30H17.5Z" fill={isLight ? '#93C5FD' : '#1E3A8A'} />
        {/* Right precision tower */}
        <path d="M25.5 30V10L31 13.5V30H25.5Z" fill={primaryFill} />
        {/* Gold horizon beam linking city & life */}
        <rect x="9" y="27.5" width="22" height="2.5" fill={accentFill} />
        {/* Gold apex accent */}
        <polygon points="25.5,10 31,13.5 31,10.5 25.5,7.2" fill={accentFill} />
      </svg>

      <span className="inline-flex items-center gap-2 leading-none">
        <span
          className={`font-bold tracking-[0.06em] ${compact ? 'text-[14px]' : 'text-[15px]'} ${enColor}`}
        >
          YANGWOO
        </span>
        <span className={`w-px h-3.5 ${dividerColor}`} aria-hidden="true" />
        <span
          className={`font-semibold tracking-[-0.02em] ${compact ? 'text-[14px]' : 'text-[15px]'} ${koColor}`}
        >
          양우종합건설
        </span>
      </span>
    </span>
  );
};
