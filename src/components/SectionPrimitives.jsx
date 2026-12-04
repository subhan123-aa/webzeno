import React, { useId } from 'react';

export function SectionWaves() {
  const id = useId().replace(/:/g, '');
  const gradLeft = `sec-wave-left-${id}`;
  const gradRight = `sec-wave-right-${id}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] sm:h-[135px] w-full overflow-hidden select-none z-0"
    >
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id={gradLeft} x1="0" y1="20" x2="720" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6E6FF" stopOpacity="0.48" />
            <stop offset="60%" stopColor="#EAF2FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={gradRight} x1="1440" y1="20" x2="720" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6E6FF" stopOpacity="0.48" />
            <stop offset="60%" stopColor="#EAF2FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M0 16 C185 38 355 102 620 128 C760 140 960 126 1440 42 L1440 140 L0 140 Z"
          fill={`url(#${gradLeft})`}
        />
        <path
          d="M0 64 C240 112 520 128 820 112 C1080 98 1275 56 1440 18 L1440 140 L0 140 Z"
          fill={`url(#${gradRight})`}
        />
        <path
          d="M0 118 C320 92 640 124 980 118 C1190 114 1340 94 1440 76 L1440 140 L0 140 Z"
          fill="#FFFFFF"
          fillOpacity="0.7"
        />
      </svg>
    </div>
  );
}

export function CornerGradientShapes() {
  const id = useId().replace(/:/g, '');
  const topLeftGrad = `sec-tl-${id}`;
  const bottomRightGrad = `sec-br-${id}`;

  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 640 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="pointer-events-none select-none absolute top-0 left-0 w-[280px] sm:w-[460px] lg:w-[620px] h-[130px] sm:h-[200px] lg:h-[250px] z-0"
      >
        <defs>
          <linearGradient id={topLeftGrad} x1="0" y1="0" x2="540" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BFD8FF" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#DCEBFF" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 H560 C410 45 260 155 0 215 Z"
          fill={`url(#${topLeftGrad})`}
        />
        <path
          d="M0 0 H390 C265 40 160 115 0 155 Z"
          fill={`url(#${topLeftGrad})`}
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 640 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="pointer-events-none select-none absolute bottom-0 right-0 w-[280px] sm:w-[460px] lg:w-[620px] h-[120px] sm:h-[180px] lg:h-[220px] z-0"
      >
        <defs>
          <linearGradient id={bottomRightGrad} x1="640" y1="240" x2="120" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BFD8FF" stopOpacity="0.50" />
            <stop offset="55%" stopColor="#DCEBFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M640 240 H110 C275 190 435 100 640 35 Z"
          fill={`url(#${bottomRightGrad})`}
        />
        <path
          d="M640 240 H260 C400 205 510 145 640 95 Z"
          fill={`url(#${bottomRightGrad})`}
        />
      </svg>
    </>
  );
}

export function SectionBadge({ icon: Icon, label }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF2FF] border border-[#DCE8FE] px-4 py-1.5 mb-5 shadow-[0_2px_10px_-3px_rgba(21,94,239,0.12)]">
      {Icon && <Icon className="w-[17px] h-[17px] text-[#075BFF] shrink-0" strokeWidth={2} />}
      <span className="text-[13px] sm:text-[13.5px] font-semibold tracking-[-0.005em] text-[#101B3A]">
        {label}
      </span>
    </div>
  );
}

export function CurvedAccentUnderline({ className = '' }) {
  const id = useId().replace(/:/g, '');
  const gradId = `accent-underline-${id}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -left-[4%] -bottom-[5px] sm:-bottom-[7px] w-[106%] h-[9px] sm:h-[11px] ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="7" x2="280" y2="7" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0E47C4" />
          <stop offset="50%" stopColor="#155EEF" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path
        d="M2 11.4C78 3.2 184 2.4 277 7.6C188 6.4 92 8.4 2 12.6Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}
