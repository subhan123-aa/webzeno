import React from 'react';
import { Rocket, ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative z-10 w-full max-w-[1440px] 2xl:max-w-[1620px] mx-auto px-4 sm:px-6 lg:px-10 py-3 sm:py-6 lg:py-6 text-center flex flex-col items-center"
    >
      {/* Agency Badge */}
      <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] border border-[#DFEAFF] px-3.5 sm:px-4 py-1.5 mb-5 sm:mb-6 shadow-[0_2px_6px_rgba(0,82,238,0.05)]">
        <Rocket className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0052EE] shrink-0" strokeWidth={2} />
        <span className="text-[12.5px] min-[375px]:text-[13px] sm:text-[14px] font-semibold tracking-[-0.005em] text-[#0E1A36]">
          Software &amp; Media Product Agency
        </span>
      </div>

      {/* Main Hero Heading */}
      <h1 className="hero-heading mx-auto w-full sm:w-[95%] max-w-[1250px] font-extrabold sm:font-bold tracking-[-0.032em] leading-[1.14] sm:leading-[1.12] text-[#101B3A]">
        <span className="block sm:whitespace-nowrap">Building Scalable</span>
        <span className="block sm:whitespace-nowrap text-[#155EEF]">
          Digital Experiences
        </span>
        <span className="block sm:whitespace-nowrap">
          for the{' '}
          <span className="relative inline-block whitespace-nowrap">
            <span>Modern World</span>
            {/* Subtle blue curved underline below the third line */}
            <svg
              aria-hidden="true"
              viewBox="0 0 380 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute -left-[3%] -bottom-[5px] sm:-bottom-[8px] w-[104%] h-[9px] sm:h-[13px]"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="wz-hero-underline" x1="0" y1="7" x2="380" y2="7" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0E47C4" />
                  <stop offset="55%" stopColor="#155EEF" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.65" />
                </linearGradient>
              </defs>
              <path
                d="M2 11.2C102 3.2 246 2.4 376 7.8C254 6.6 122 8.4 2 12.6Z"
                fill="url(#wz-hero-underline)"
              />
            </svg>
          </span>
        </span>
      </h1>

      {/* Description */}
      <p className="mx-auto mt-5 sm:mt-7 max-w-[360px] sm:max-w-[610px] xl:max-w-[650px] text-[15.5px] min-[390px]:text-[16px] sm:text-[18px] xl:text-[19px] leading-[1.6] font-normal text-[#3E495E]">
        We design and develop digital products that help ambitious
        businesses move forward.
      </p>

      {/* CTA Buttons */}
      <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
        <a
          href="#contact"
          className="w-full sm:w-[208px] h-[50px] inline-flex items-center justify-center gap-2.5 rounded-[14px] bg-gradient-to-r from-[#0044DC] to-[#0064FF] hover:from-[#003BC4] hover:to-[#0054DB] px-6 text-[15px] font-bold text-white shadow-[0_6px_18px_rgba(0,82,238,0.24)] hover:shadow-[0_10px_24px_rgba(0,82,238,0.34)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-200 group"
        >
          <span>Start a Project</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={2.2}
          />
        </a>

        <a
          href="#clients"
          className="w-full sm:w-[196px] h-[50px] inline-flex items-center justify-center rounded-[14px] bg-white border-[1.5px] border-[#2563EB] hover:border-[#0044DC] hover:bg-[#F5F8FF] px-6 text-[15px] font-bold text-[#004CE0] shadow-[0_2px_8px_rgba(16,27,58,0.04)] hover:shadow-[0_6px_16px_rgba(0,82,238,0.12)] hover:-translate-y-[1px] active:translate-y-0 transition-all duration-200"
        >
          <span>View Our Work</span>
        </a>
      </div>
    </section>
  );
}
