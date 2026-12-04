import React from 'react';

export default function HeroWaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[96px] sm:h-[140px] lg:inset-0 lg:h-full w-full overflow-hidden select-none z-0"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="wz-edge-left" x1="0" y1="300" x2="210" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6E6FF" stopOpacity="0.52" />
            <stop offset="70%" stopColor="#EBF2FF" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="wz-edge-right" x1="1440" y1="160" x2="1080" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D8E7FF" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#EAF2FF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="wz-wave-bottom-back" x1="120" y1="740" x2="1320" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CDE0FF" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#E8F0FF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#C8DCFF" stopOpacity="0.5" />
          </linearGradient>

          <linearGradient id="wz-wave-bottom-left" x1="0" y1="760" x2="560" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BDD6FF" stopOpacity="0.5" />
            <stop offset="65%" stopColor="#E0ECFF" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="wz-wave-bottom-right" x1="1440" y1="740" x2="880" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C2DAFF" stopOpacity="0.52" />
            <stop offset="65%" stopColor="#E3EDFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft curved accent on the left edge */}
        <path
          d="M0 365 C85 350 155 310 195 250 C175 345 105 420 0 475 Z"
          fill="url(#wz-edge-left)"
        />

        {/* Soft curved accent on the right edge */}
        <path
          d="M1440 165 C1295 245 1190 385 1155 565 C1130 695 1055 785 950 845 L1440 900 Z"
          fill="url(#wz-edge-right)"
        />

        {/* Layered light-blue waves at the bottom */}
        <path
          d="M0 785 C205 735 415 825 695 855 C965 885 1200 770 1440 735 L1440 900 L0 900 Z"
          fill="url(#wz-wave-bottom-back)"
        />

        <path
          d="M0 818 C175 780 350 835 550 885 C630 904 700 900 760 900 L0 900 Z"
          fill="url(#wz-wave-bottom-left)"
        />

        <path
          d="M1440 760 C1255 772 1090 852 880 884 C785 898 705 900 635 900 L1440 900 Z"
          fill="url(#wz-wave-bottom-right)"
        />

        {/* Subtle foreground crest */}
        <path
          d="M0 882 C250 828 515 868 760 888 C1015 910 1245 876 1440 845 L1440 900 L0 900 Z"
          fill="#FFFFFF"
          fillOpacity="0.65"
        />
      </svg>
    </div>
  );
}
