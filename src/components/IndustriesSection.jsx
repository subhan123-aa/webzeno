import React from 'react';
import {
  Layers,
  ShoppingCart,
  Utensils,
  BriefcaseMedical,
  GraduationCap,
  Building2,
  Truck,
  Landmark,
  Settings,
} from 'lucide-react';
import { CornerGradientShapes, CurvedAccentUnderline, SectionBadge } from './SectionPrimitives';

const INDUSTRIES = [
  // Row 1
  {
    title: 'E-commerce & Retail',
    description: 'Build, manage and grow your online business.',
    Icon: ShoppingCart,
  },
  {
    title: 'Food & Delivery',
    description: 'Digital solutions for food, restaurants and local delivery.',
    Icon: Utensils,
  },
  {
    title: 'Healthcare & Wellness',
    description: 'Patient-focused digital products and platforms.',
    Icon: BriefcaseMedical,
  },
  {
    title: 'Education & E-Learning',
    description: 'Modern learning platforms and education solutions.',
    Icon: GraduationCap,
  },
  // Row 2
  {
    title: 'Real Estate',
    description: 'Smart digital solutions for property and real estate businesses.',
    Icon: Building2,
  },
  {
    title: 'Logistics & Transport',
    description: 'Technology to streamline delivery and operations.',
    Icon: Truck,
  },
  {
    title: 'Finance & Fintech',
    description: 'Secure, scalable and compliant financial solutions.',
    Icon: Landmark,
  },
  {
    title: 'Manufacturing & Services',
    description: 'Digital transformation for service and manufacturing brands.',
    Icon: Settings,
  },
];

export default function IndustriesSection() {
  return (
    <section
      id="services"
      className="relative w-full bg-white py-12 sm:py-20 lg:py-24 overflow-hidden"
    >
      <CornerGradientShapes />

      <div className="relative z-10 w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionBadge
          icon={Layers}
          label={
            <>
              Industries We <span className="text-[#075BFF]">Serve</span>
            </>
          }
        />

        <h2 className="mx-auto max-w-[820px] text-[28px] min-[375px]:text-[30px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.028em] leading-[1.18] text-[#101B3A]">
          Industries We Help{' '}
          <span className="relative inline-block text-[#075BFF]">
            <span>Grow Digitally</span>
            <CurvedAccentUnderline />
          </span>
        </h2>

        <p className="mt-4 text-[13.5px] sm:text-[15.5px] lg:text-[16px] leading-[1.55] text-[#475467] max-w-[680px] mx-auto px-2 sm:px-0">
          Tailored digital solutions for diverse industries to build, scale and lead in their market.
        </p>

        {/* Desktop 4 × 2 | Tablet 2 × 4 | Mobile 2 × 4 */}
        <div className="mt-9 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3 sm:gap-4 lg:gap-5">
          {INDUSTRIES.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group relative rounded-[14px] sm:rounded-[16px] bg-white border border-[#E2ECFC] p-4 sm:p-6 flex flex-col items-start justify-start text-left h-full shadow-[0_10px_28px_-8px_rgba(16,27,58,0.06),0_3px_10px_-3px_rgba(21,94,239,0.04)] hover:border-[#BDD5FF] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(21,94,239,0.13)] transition-all duration-200"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-[10px] sm:rounded-[12px] bg-[#EAF2FF] border border-[#DCE8FE] flex items-center justify-center shrink-0 mb-3.5 sm:mb-4 group-hover:bg-[#DCEBFF] transition-colors duration-200">
                <Icon className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#075BFF]" strokeWidth={1.9} />
              </div>
              <h3 className="text-[14px] min-[375px]:text-[15px] sm:text-[17px] font-bold tracking-[-0.015em] text-[#101B3A] leading-snug">
                {title}
              </h3>
              <p className="text-[12px] sm:text-[13.5px] text-[#475467] mt-1.5 leading-[1.5]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
