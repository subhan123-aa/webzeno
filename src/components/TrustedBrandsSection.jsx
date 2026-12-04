import React, { useState, useEffect, useMemo } from 'react';
import { Handshake } from 'lucide-react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { CornerGradientShapes, SectionBadge } from './SectionPrimitives';
import { BrandLogoRenderer } from './BrandLogos';
import { INITIAL_BRANDS } from './admin/adminData';

function BrandCard({ brand }) {
  const cardClasses =
    'shrink-0 w-[184px] sm:w-[216px] lg:w-[232px] h-[86px] sm:h-[102px] lg:h-[110px] mr-3.5 sm:mr-5 rounded-[14px] sm:rounded-[16px] bg-white border border-[#DCE8FE] px-4 sm:px-5 flex items-center justify-center shadow-[0_10px_28px_-8px_rgba(16,27,58,0.06),0_3px_10px_-3px_rgba(21,94,239,0.05)] hover:border-[#BFD6FF] hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(21,94,239,0.13)] transition-all duration-200';

  const inner = (
    <div className="scale-[0.88] sm:scale-[0.96] lg:scale-100 origin-center flex items-center justify-center">
      <BrandLogoRenderer brand={brand} />
    </div>
  );

  if (brand.websiteUrl) {
    return (
      <a
        href={brand.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={brand.name}
        title={brand.description || brand.name}
        className={cardClasses}
      >
        {inner}
      </a>
    );
  }

  return (
    <div
      aria-label={brand.name}
      title={brand.description || brand.name}
      className={cardClasses}
    >
      {inner}
    </div>
  );
}

export default function TrustedBrandsSection() {
  const [brands, setBrands] = useState(INITIAL_BRANDS);
  const [syncedFromDb, setSyncedFromDb] = useState(false);

  useEffect(() => {
    if (!db) return undefined;

    const unsubscribe = onSnapshot(
      query(collection(db, 'brands'), where('active', '==', true)),
      (snapshot) => {
        const docs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setBrands(docs);
        setSyncedFromDb(true);
      },
      () => {
        // Keep built-in brands if Firestore rules for brands are not yet published
        setBrands(INITIAL_BRANDS);
        setSyncedFromDb(false);
      },
    );

    return () => unsubscribe();
  }, []);

  const activeBrands = useMemo(() => {
    return [...brands]
      .filter((brand) => brand.active !== false)
      .sort((a, b) => Number(a.order ?? 999) - Number(b.order ?? 999));
  }, [brands]);

  // Repeat active brands enough times in each marquee half so short lists still scroll seamlessly across wide viewports
  const trackGroup = useMemo(() => {
    if (activeBrands.length === 0) return [];
    const minCardsPerHalf = 6;
    const repeated = [];
    while (repeated.length < minCardsPerHalf) {
      repeated.push(...activeBrands);
    }
    return repeated;
  }, [activeBrands]);

  // Gracefully hide the section when Firestore is connected and no active brands exist
  if (syncedFromDb && activeBrands.length === 0) {
    return null;
  }

  if (activeBrands.length === 0) {
    return null;
  }

  return (
    <section
      id="clients"
      className="relative w-full bg-white py-12 sm:py-20 lg:py-24 overflow-hidden"
    >
      <CornerGradientShapes />

      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Badge */}
        <SectionBadge icon={Handshake} label="Our Trusted Partners" />

        {/* Heading with thin blue horizontal lines */}
        <div className="flex items-center justify-center gap-3.5 sm:gap-5 lg:gap-7">
          <span
            aria-hidden="true"
            className="hidden sm:block h-[1.5px] w-14 md:w-20 lg:w-28 bg-gradient-to-r from-transparent via-[#155EEF]/55 to-[#155EEF]/85 rounded-full shrink-0"
          />
          <h2 className="whitespace-nowrap text-[20.5px] min-[360px]:text-[22.5px] min-[390px]:text-[25px] min-[420px]:text-[27px] sm:text-[34px] lg:text-[40px] font-extrabold tracking-[-0.028em] sm:tracking-[-0.025em] leading-[1.15] text-[#101B3A]">
            Trusted by <span className="text-[#075BFF]">Leading Brands</span>
          </h2>
          <span
            aria-hidden="true"
            className="hidden sm:block h-[1.5px] w-14 md:w-20 lg:w-28 bg-gradient-to-l from-transparent via-[#155EEF]/55 to-[#155EEF]/85 rounded-full shrink-0"
          />
        </div>

        {/* Subtitle */}
        <p className="mt-3 text-[14px] sm:text-[15.5px] lg:text-[16px] leading-[1.55] text-[#475467] max-w-[620px] mx-auto">
          Innovators and industry leaders who rely on our digital infrastructure.
        </p>
      </div>

      {/* Single-Line Continuous Infinite Sliding Carousel */}
      <div className="relative z-10 mt-8 sm:mt-11 lg:mt-12 w-full max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-8">
        <div className="brands-marquee-viewport relative py-3 -my-3">
          {/* Subtle edge fade masks on wider screens */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-12 lg:w-20 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-12 lg:w-20 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div className="brands-marquee-track" role="region" aria-label="Trusted partner brand logos">
            {/* Primary track group */}
            <div className="flex flex-nowrap items-center shrink-0">
              {trackGroup.map((brand, idx) => (
                <BrandCard key={`${brand.id || brand.name}-${idx}`} brand={brand} />
              ))}
            </div>

            {/* Duplicate track group for seamless loop */}
            <div className="flex flex-nowrap items-center shrink-0" aria-hidden="true">
              {trackGroup.map((brand, idx) => (
                <BrandCard key={`dup-${brand.id || brand.name}-${idx}`} brand={brand} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
