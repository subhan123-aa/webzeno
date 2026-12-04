import React from 'react';
import { Zap, Award, Coins, Headset } from 'lucide-react';
import { SectionBadge, CurvedAccentUnderline, SectionWaves } from './SectionPrimitives';

function ScalableChartIcon({ className = 'w-6 h-6 text-[#155EEF]' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 19V14H7.5V19M10.25 19V11H13.75V19M16.5 19V8H20V19"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 11.5C8.5 10.5 13 8 18.5 3.5M18.5 3.5H14.5M18.5 3.5V7.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PILLARS = [
  {
    title: 'Top-notch Quality',
    description:
      'Pixel-precise interfaces, thoughtful UX, and production-grade code that is built to last.',
    Icon: Award,
  },
  {
    title: 'Transparent Pricing',
    description:
      'Clear scopes, straightforward milestones, and no surprises when it comes to budgets or timelines.',
    Icon: Coins,
  },
  {
    title: 'Dedicated Support',
    description:
      'Responsive communication, post-launch care, and a partner mindset through every phase.',
    Icon: Headset,
  },
  {
    title: 'Scalable Solutions',
    description:
      'Architecture and workflows designed to support expansion, automation, and future product growth.',
    Icon: ScalableChartIcon,
  },
];

export default function WhatSetsUsApartSection() {
  return (
    <section
      id="apart"
      className="relative w-full bg-white py-12 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionBadge icon={Zap} label="What sets us apart" />

        <h2 className="mx-auto max-w-[780px] text-[30px] sm:text-[40px] lg:text-[46px] font-bold tracking-[-0.028em] leading-[1.18] text-[#101B3A]">
          What Sets Us{' '}
          <span className="relative inline-block text-[#155EEF]">
            <span>Apart</span>
            <CurvedAccentUnderline />
          </span>
        </h2>

        <p className="mt-3.5 text-[15px] sm:text-[16.5px] text-[#475467] max-w-[660px] mx-auto">
          Structured delivery, transparent collaboration, and execution that scales.
        </p>

        {/* 4 Equal-Width Cards in One Horizontal Row on Desktop */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="rounded-[18px] bg-white border border-[#E5EEFC] p-6 sm:p-7 flex flex-col items-start text-left h-full shadow-[0_10px_28px_-8px_rgba(16,27,58,0.06),0_2px_8px_-2px_rgba(21,94,239,0.04)] hover:border-[#C7DBFF] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(21,94,239,0.12)] transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-[13px] bg-[#EEF4FF] flex items-center justify-center mb-5 shrink-0">
                <Icon className="w-6 h-6 text-[#155EEF]" strokeWidth={1.9} />
              </div>
              <h3 className="text-[18px] sm:text-[19px] font-bold tracking-[-0.015em] text-[#101B3A] leading-snug">
                {title}
              </h3>
              <p className="mt-2.5 text-[14px] sm:text-[14.5px] leading-[1.6] text-[#475467]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <SectionWaves />
    </section>
  );
}
