import React, { useState, useEffect, useCallback } from 'react';
import { Heart, Star, User } from 'lucide-react';
import { SectionBadge, CurvedAccentUnderline, SectionWaves } from './SectionPrimitives';

function QuoteMarkIcon() {
  return (
    <svg width="26" height="20" viewBox="0 0 28 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M11.5 2.5C6.5 4.2 3.2 8.2 3 13.5H10.5V20.5H1.5V13.8C1.5 7 5.2 2.4 10.8 0.5L11.5 2.5ZM26.5 2.5C21.5 4.2 18.2 8.2 18 13.5H25.5V20.5H16.5V13.8C16.5 7 20.2 2.4 25.8 0.5L26.5 2.5Z"
        fill="#155EEF"
      />
    </svg>
  );
}

const TESTIMONIALS = [
  {
    id: 'reihan',
    quote:
      '“WebZeno helped us launch our delivery app SabjiHub in Islampur. The team is professional, fast, and truly understands business needs.”',
    name: 'Reihan Reza',
    role: 'Founder',
  },
  {
    id: 'aman',
    quote:
      '“Our website and digital setup were delivered on time with a clean, modern look. Great communication and ongoing support!”',
    name: 'Aman Khan',
    role: 'Founder',
  },
  {
    id: 'faizan',
    quote:
      '“Reliable, creative, and result-driven! WebZeno is our go-to partner for web, app, and digital product development.”',
    name: 'Faizan Alam',
    role: 'CEO',
  },
];

const SLIDE_TRACK = [...TESTIMONIALS, ...TESTIMONIALS];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const advance = useCallback(() => {
    setTransitionEnabled(true);
    setActiveIndex((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(advance, 3800);
    return () => clearInterval(timer);
  }, [isPaused, advance]);

  const handleTransitionEnd = () => {
    if (activeIndex >= TESTIMONIALS.length) {
      setTransitionEnabled(false);
      setActiveIndex(activeIndex % TESTIMONIALS.length);
    }
  };

  useEffect(() => {
    if (!transitionEnabled) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setTransitionEnabled(true));
      });
      return () => cancelAnimationFrame(raf);
    }
    return undefined;
  }, [transitionEnabled]);

  const currentDot = activeIndex % TESTIMONIALS.length;

  return (
    <section
      id="why-us"
      className="relative w-full bg-white py-12 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionBadge icon={Heart} label="Loved by Visionaries" />

        <h2 className="mx-auto max-w-[780px] text-[30px] sm:text-[40px] lg:text-[46px] font-bold tracking-[-0.028em] leading-[1.18] text-[#101B3A]">
          Loved by{' '}
          <span className="relative inline-block text-[#155EEF]">
            <span>Visionaries</span>
            <CurvedAccentUnderline />
          </span>
        </h2>

        <p className="mt-3.5 text-[15px] sm:text-[16.5px] text-[#475467] max-w-[700px] mx-auto">
          Don&apos;t just take our word for it. Hear from founders, creators, and leaders who have partnered with us.
        </p>

        {/* Automatic Horizontal Sliding Testimonial Carousel */}
        <div
          className="mt-8 sm:mt-12 overflow-hidden py-4 -my-4 px-0"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex items-stretch ${
              transitionEnabled ? 'transition-transform duration-700 ease-out' : 'transition-none'
            }`}
            style={{
              '--testimonial-shift': activeIndex,
              transform: 'translate3d(calc(var(--testimonial-shift) * -100% / var(--testimonials-visible, 3)), 0, 0)',
            }}
          >
            {SLIDE_TRACK.map(({ id, quote, name, role }, idx) => (
              <div
                key={`${id}-${idx}`}
                className="shrink-0 w-full md:w-1/2 lg:w-1/3 px-0.5 sm:px-3"
              >
                <article className="h-full rounded-[18px] bg-white border border-[#E5EEFC] p-6 sm:p-7 flex flex-col justify-between text-left shadow-[0_10px_28px_-8px_rgba(16,27,58,0.07),0_2px_8px_-2px_rgba(21,94,239,0.04)] hover:border-[#C7DBFF] hover:shadow-[0_14px_34px_-8px_rgba(21,94,239,0.12)] transition-all duration-200">
                  <div>
                    {/* Top Row: Quote Icon + 5 Gold Stars */}
                    <div className="flex items-center justify-between">
                      <QuoteMarkIcon />
                      <div className="inline-flex items-center gap-1" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                            strokeWidth={1.5}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Quote Text */}
                    <p className="mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#26324B]">
                      {quote}
                    </p>
                  </div>

                  {/* Divider + Author */}
                  <div className="mt-6 pt-5 border-t border-[#EDF2FA] flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-[#EAF2FF] border border-[#D8E7FF] flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-[#155EEF] fill-[#155EEF]/20" strokeWidth={1.9} />
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-[#101B3A] leading-tight">
                        {name}
                      </div>
                      <div className="text-[13px] text-[#64748B] mt-0.5">
                        {role}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Testimonials pagination">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = currentDot === idx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show testimonial from ${item.name}`}
                onClick={() => {
                  setTransitionEnabled(true);
                  setActiveIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-2.5 bg-[#155EEF]'
                    : 'w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                }`}
              />
            );
          })}
        </div>
      </div>

      <SectionWaves />
    </section>
  );
}
