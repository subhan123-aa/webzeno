import React, { useId } from 'react';

export function ParyFlyLogo() {
  const gradId = `pf-grad-${useId().replace(/:/g, '')}`;
  return (
    <div className="inline-flex items-center gap-2.5 select-none whitespace-nowrap">
      <svg width="38" height="36" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <defs>
          <linearGradient id={gradId} x1="2" y1="14" x2="29" y2="4" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0044DC" />
            <stop offset="100%" stopColor="#1D7AFC" />
          </linearGradient>
        </defs>
        <path
          d="M28.5 3.5L3.5 13.5L13 17.5L17 26.5L28.5 3.5Z"
          fill={`url(#${gradId})`}
        />
        <path d="M13 17.5L28.5 3.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="text-[22px] sm:text-[23px] font-extrabold tracking-[-0.025em] leading-none">
        <span className="text-[#101B3A]">Pary</span>
        <span className="text-[#155EEF]">Fly</span>
      </span>
    </div>
  );
}

export function SabjiHubLogo() {
  const uid = useId().replace(/:/g, '');
  const leaf1 = `sh-leaf-1-${uid}`;
  const leaf2 = `sh-leaf-2-${uid}`;
  return (
    <div className="inline-flex items-center gap-2.5 select-none whitespace-nowrap">
      <svg width="40" height="36" viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <defs>
          <linearGradient id={leaf1} x1="2" y1="4" x2="20" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#84CC16" />
            <stop offset="100%" stopColor="#16A34A" />
          </linearGradient>
          <linearGradient id={leaf2} x1="12" y1="2" x2="32" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>
        </defs>
        <path
          d="M4 9C4 9 14 7 18 17C20 22 18 27 18 27C18 27 8 26 5 18C3.5 14 4 9 4 9Z"
          fill={`url(#${leaf1})`}
        />
        <path
          d="M32 5C32 5 20 6 16 16C13.5 22 17 28 17 28C17 28 27 25 30.5 16C32.5 11 32 5 32 5Z"
          fill={`url(#${leaf2})`}
        />
        <path d="M17.5 27.5C20 20 24.5 13.5 29.5 8.5" stroke="#DCFCE7" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="text-[22px] sm:text-[23px] font-bold tracking-[-0.02em] leading-none">
        <span className="text-[#15803D]">Sabji</span>
        <span className="text-[#22C55E]">Hub</span>
      </span>
    </div>
  );
}

export function SubhanAcademyLogo() {
  const capId = `sa-cap-${useId().replace(/:/g, '')}`;
  return (
    <div className="inline-flex items-center gap-2.5 select-none whitespace-nowrap">
      <svg width="42" height="36" viewBox="0 0 38 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <defs>
          <linearGradient id={capId} x1="4" y1="6" x2="32" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#155EEF" />
          </linearGradient>
        </defs>
        <path d="M19 4L35 11.5L19 19L3 11.5L19 4Z" fill={`url(#${capId})`} />
        <path d="M9.5 16V23.5C9.5 23.5 13.5 27 19 27C24.5 27 28.5 23.5 28.5 23.5V16L19 20.5L9.5 16Z" fill="#155EEF" />
        <path d="M5.5 13V21.5" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        <circle cx="5.5" cy="23" r="1.8" fill="#155EEF" />
      </svg>
      <div className="flex flex-col text-left leading-[1.08]">
        <span className="text-[18px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#101B3A]">
          Subhan
        </span>
        <span className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] text-[#101B3A]">
          Academy
        </span>
      </div>
    </div>
  );
}

export function ZemiGoLogo() {
  return (
    <div className="inline-flex items-center gap-2.5 select-none whitespace-nowrap">
      <svg width="38" height="38" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <path
          d="M11 11V9.5C11 6.46 13.46 4 16.5 4C19.54 4 22 6.46 22 9.5V11"
          stroke="#155EEF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M6.5 11H26.5L28.5 27.5C28.7 29.1 27.45 30.5 25.85 30.5H7.15C5.55 30.5 4.3 29.1 4.5 27.5L6.5 11Z"
          fill="#155EEF"
        />
        <path
          d="M12.5 16.5H20.5L13 24.5H21"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[22px] sm:text-[23px] font-extrabold tracking-[-0.03em] text-[#101B3A] leading-none">
        ZemiGo
      </span>
    </div>
  );
}

export function WBNConnectLogo() {
  const gradId = `wbn-grad-${useId().replace(/:/g, '')}`;
  return (
    <div className="inline-flex items-center gap-2 select-none whitespace-nowrap">
      <svg width="36" height="30" viewBox="0 0 36 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <defs>
          <linearGradient id={gradId} x1="2" y1="4" x2="34" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="55%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#155EEF" />
          </linearGradient>
        </defs>
        <path
          d="M3.5 5.5L10.5 22.5L18 9L25.5 22.5L32.5 5.5"
          stroke={`url(#${gradId})`}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[18.5px] sm:text-[19.5px] font-bold tracking-[-0.025em] leading-none">
        <span className="text-[#101B3A]">WBN</span>
        <span className="text-[#5B21B6]">Connect</span>
      </span>
    </div>
  );
}

export function FastBillLogo() {
  const gradId = `fb-grad-${useId().replace(/:/g, '')}`;
  return (
    <div className="inline-flex items-center gap-2.5 select-none whitespace-nowrap">
      <svg width="38" height="34" viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <defs>
          <linearGradient id={gradId} x1="3" y1="6" x2="32" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="45%" stopColor="#075BFF" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <path
          d="M3.5 14.5L31.5 5.5L17.5 26.5L14 17.5L3.5 14.5Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M14 17.5L31.5 5.5L21 20.5L14 17.5Z"
          fill="#60A5FA"
          fillOpacity="0.45"
        />
      </svg>
      <span className="text-[22px] sm:text-[23px] font-extrabold tracking-[-0.025em] leading-none text-[#101B3A]">
        Fast<span className="font-semibold">Bill</span>
      </span>
    </div>
  );
}

export const BUILTIN_BRAND_LOGOS = {
  paryfly: ParyFlyLogo,
  sabjihub: SabjiHubLogo,
  'subhan-academy': SubhanAcademyLogo,
  zemigo: ZemiGoLogo,
  wbnconnect: WBNConnectLogo,
  fastbill: FastBillLogo,
};

/**
 * Renders either the admin-uploaded brand logo image or the matching
 * built-in brand vector mark, falling back cleanly to crisp typography.
 */
export function BrandLogoRenderer({ brand, imgClassName = 'max-h-[54px] sm:max-h-[60px] max-w-[172px]' }) {
  if (brand?.logoUrl) {
    return (
      <img
        src={brand.logoUrl}
        alt={brand.name || 'Partner brand'}
        loading="lazy"
        className={`block ${imgClassName} w-auto h-auto object-contain select-none`}
      />
    );
  }

  const key = (brand?.logoKey || brand?.id || '').toLowerCase();
  const BuiltInLogo = BUILTIN_BRAND_LOGOS[key];
  if (BuiltInLogo) {
    return <BuiltInLogo />;
  }

  return (
    <span className="text-[19px] sm:text-[20px] font-extrabold tracking-[-0.02em] text-[#101B3A] whitespace-nowrap">
      {brand?.name || 'Brand'}
    </span>
  );
}
