import React from 'react';
import { Layers } from 'lucide-react';
import { CornerGradientShapes, CurvedAccentUnderline, SectionBadge } from './SectionPrimitives';

function FlutterIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
      <path d="M18.6 3L5.6 16L9.6 20L26.6 3H18.6Z" fill="#47C5FB" />
      <path d="M18.6 14.8L11.6 21.8L15.6 25.8L26.6 14.8H18.6Z" fill="#47C5FB" />
      <path d="M15.6 25.8L18.6 28.8H26.6L19.6 21.8L15.6 25.8Z" fill="#00569E" />
      <path d="M11.6 21.8L15.6 17.8L19.6 21.8L15.6 25.8L11.6 21.8Z" fill="#00B5F8" />
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
      <circle cx="18" cy="18" r="2.8" fill="#087EA4" />
      <ellipse cx="18" cy="18" rx="14.5" ry="5.6" stroke="#149ECA" strokeWidth="1.9" />
      <ellipse cx="18" cy="18" rx="14.5" ry="5.6" transform="rotate(60 18 18)" stroke="#149ECA" strokeWidth="1.9" />
      <ellipse cx="18" cy="18" rx="14.5" ry="5.6" transform="rotate(120 18 18)" stroke="#149ECA" strokeWidth="1.9" />
    </svg>
  );
}

function NextJsIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
      <circle cx="16" cy="16" r="14" fill="#0F172A" />
      <path d="M11 22V10.5L23.5 25.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 10.5V18" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

function NodeJsIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
      <path
        d="M16 2.5L28 9.4V23.2L16 30L4 23.2V9.4L16 2.5Z"
        stroke="#539E43"
        strokeWidth="2.2"
        fill="#F0FDF4"
      />
      <text
        x="16"
        y="20"
        textAnchor="middle"
        fill="#539E43"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        JS
      </text>
    </svg>
  );
}

function FirebaseIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
      <path d="M6.5 24.5L10.4 4.8C10.6 3.8 11.9 3.6 12.4 4.5L16.3 11.9L6.5 24.5Z" fill="#FFA000" />
      <path d="M6.5 24.5L19.8 11.5C20.5 10.8 21.7 11.2 21.9 12.2L25.5 24.5L16.5 29.5C15.9 29.8 15.2 29.8 14.6 29.5L6.5 24.5Z" fill="#FFCA28" />
      <path d="M6.5 24.5L15.3 10.4C15.7 9.7 16.7 9.8 17 10.5L18.8 14.3L6.5 24.5Z" fill="#F57C00" />
    </svg>
  );
}

function MySqlIcon() {
  return (
    <svg width="36" height="34" viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
      <path
        d="M27.5 22.5C24.5 21 22.5 18 21.5 14C20.5 9.8 17.5 6.5 13.5 5.2C10.5 4.2 7.8 4.8 6.5 6.5C8.5 6.3 10.2 7 11.5 8.5C9.5 8.3 7.8 9.2 6.8 10.8C8.4 10.8 9.8 11.6 10.8 13C12 14.8 12.5 17.5 14 20.5C15.8 24 19 26.2 23 26.8C25.5 27.2 28 26.4 29.5 24.8C28.8 23.8 28.2 23 27.5 22.5Z"
        stroke="#00758F"
        strokeWidth="1.9"
        strokeLinejoin="round"
        fill="#E0F2FE"
      />
      <circle cx="12.5" cy="9.2" r="1" fill="#00758F" />
    </svg>
  );
}

function RazorpayIcon() {
  return (
    <svg width="32" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 sm:w-8 sm:h-8 shrink-0">
      <path d="M18.2 4L9.5 28H15.2L24 4H18.2Z" fill="#072654" />
      <path d="M22.5 4L15.8 22.5L21 20.2L26.5 4H22.5Z" fill="#3395FF" />
      <path d="M6.5 18.5L15.5 14.5L13.5 20L5 23.5L6.5 18.5Z" fill="#3395FF" />
    </svg>
  );
}

function AwsIcon() {
  return (
    <svg width="38" height="34" viewBox="0 0 38 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-8 sm:w-10 sm:h-9 shrink-0">
      <text
        x="19"
        y="17"
        textAnchor="middle"
        fill="#101B3A"
        fontSize="13.5"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        aws
      </text>
      <path
        d="M6.5 21.5C12.5 26 24.5 26.2 31.5 21.2"
        stroke="#FF9900"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M28.5 19.8L32.2 21L30.8 24.5"
        stroke="#FF9900"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DockerIcon() {
  return (
    <svg width="36" height="34" viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
      <rect x="8" y="13" width="4" height="3.5" rx="0.6" fill="#2496ED" />
      <rect x="13" y="13" width="4" height="3.5" rx="0.6" fill="#2496ED" />
      <rect x="18" y="13" width="4" height="3.5" rx="0.6" fill="#2496ED" />
      <rect x="13" y="8.5" width="4" height="3.5" rx="0.6" fill="#2496ED" />
      <rect x="18" y="8.5" width="4" height="3.5" rx="0.6" fill="#2496ED" />
      <path
        d="M4.5 18.2H26.8C28.2 18.2 29.8 16.5 30.2 14.8C31.8 15.2 32.8 16.6 32.6 18.2C32.2 22.8 26.5 26.8 17.5 26.8C9.8 26.8 4.8 23.2 4.5 18.2Z"
        fill="#2496ED"
      />
      <circle cx="11" cy="21.5" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16C3 21.75 6.72 26.62 11.89 28.34C12.54 28.46 12.78 28.06 12.78 27.72C12.78 27.41 12.77 26.39 12.76 25.31C9.15 26.09 8.39 23.78 8.39 23.78C7.8 22.28 6.95 21.88 6.95 21.88C5.77 21.08 7.04 21.09 7.04 21.09C8.34 21.18 9.03 22.43 9.03 22.43C10.19 24.41 12.06 23.84 12.8 23.51C12.92 22.67 13.26 22.1 13.63 21.77C10.75 21.44 7.72 20.33 7.72 15.37C7.72 13.96 8.22 12.8 9.05 11.9C8.92 11.57 8.47 10.25 9.18 8.47C9.18 8.47 10.27 8.12 12.75 9.8C13.79 9.51 14.9 9.37 16 9.36C17.1 9.37 18.21 9.51 19.25 9.8C21.73 8.12 22.82 8.47 22.82 8.47C23.53 10.25 23.08 11.57 22.95 11.9C23.78 12.8 24.28 13.96 24.28 15.37C24.28 20.34 21.25 21.44 18.36 21.76C18.83 22.16 19.24 22.96 19.24 24.18C19.24 25.93 19.23 27.34 19.23 27.72C19.23 28.06 19.46 28.47 20.12 28.34C25.29 26.62 29 21.75 29 16C29 8.82 23.18 3 16 3Z"
        fill="#0F172A"
      />
    </svg>
  );
}

function CloudflareIcon() {
  return (
    <svg width="38" height="32" viewBox="0 0 38 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-8 sm:w-10 sm:h-8 shrink-0">
      <path
        d="M27.8 23.5H8.2C4.9 23.5 2.5 21.2 2.5 18.2C2.5 15.4 4.6 13.1 7.4 12.8C8.3 8.4 12.2 5.2 16.9 5.2C21.5 5.2 25.4 8.3 26.5 12.6C27 12.5 27.5 12.4 28.1 12.4C31.3 12.4 33.8 14.9 33.8 18C33.8 21.1 31.1 23.5 27.8 23.5Z"
        fill="#F38020"
      />
      <path
        d="M31.5 13.6C30.8 13.3 30 13.2 29.2 13.2C28.8 13.2 28.5 13.2 28.1 13.3C27.9 12.9 27.6 12.5 27.3 12.2L21.5 19.6L28.8 19.8L34.8 19.9C35.2 19.1 35.5 18.2 35.5 17.3C35.5 15.5 33.8 14.1 31.5 13.6Z"
        fill="#FAAE40"
      />
      <path d="M10.5 20.5H27.5" stroke="#FFF7ED" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
    </svg>
  );
}

function TypeScriptIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
      <rect x="3" y="3" width="26" height="26" rx="4.5" fill="#0066CC" />
      <text
        x="18.2"
        y="24.2"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13.5"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
        letterSpacing="-0.5"
      >
        TS
      </text>
    </svg>
  );
}

const TECH_STACK = [
  // Row 1
  { name: 'Flutter', Icon: FlutterIcon },
  { name: 'React', Icon: ReactIcon },
  { name: 'Next.js', Icon: NextJsIcon },
  { name: 'Node.js', Icon: NodeJsIcon },
  // Row 2
  { name: 'Firebase', Icon: FirebaseIcon },
  { name: 'MySQL', Icon: MySqlIcon },
  { name: 'Razorpay', Icon: RazorpayIcon },
  { name: 'AWS', Icon: AwsIcon },
  // Row 3
  { name: 'Docker', Icon: DockerIcon },
  { name: 'GitHub', Icon: GitHubIcon },
  { name: 'Cloudflare', Icon: CloudflareIcon },
  { name: 'TypeScript', Icon: TypeScriptIcon },
];

export default function TechStackSection() {
  return (
    <section
      id="stack"
      className="relative w-full bg-white py-12 sm:py-20 lg:py-24 overflow-hidden"
    >
      <CornerGradientShapes />

      <div className="relative z-10 w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionBadge icon={Layers} label="Our Technology Stack" />

        <h2 className="mx-auto max-w-[820px] text-[28px] min-[375px]:text-[30px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-[-0.028em] leading-[1.18] text-[#101B3A]">
          <span className="block">Our Technology Stack Behind</span>
          <span className="relative inline-block text-[#075BFF] mt-0.5">
            <span>Digital Excellence</span>
            <CurvedAccentUnderline />
          </span>
        </h2>

        <p className="mt-4 text-[13.5px] sm:text-[15.5px] lg:text-[16px] leading-[1.55] text-[#475467] max-w-[680px] mx-auto px-2 sm:px-0">
          We leverage industry-leading technologies to build secure, scalable and high-performance digital solutions.
        </p>

        {/* Desktop 4 × 3 | Tablet 3 × 4 | Mobile 2 × 6 */}
        <div className="mt-9 sm:mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {TECH_STACK.map(({ name, Icon }) => (
            <div
              key={name}
              className="group h-[70px] sm:h-[84px] lg:h-[90px] rounded-[14px] sm:rounded-[16px] bg-white border border-[#E2ECFC] px-3 sm:px-5 lg:px-6 flex items-center justify-start gap-2.5 sm:gap-4 shadow-[0_10px_28px_-8px_rgba(16,27,58,0.06),0_3px_10px_-3px_rgba(21,94,239,0.04)] hover:border-[#BDD5FF] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(21,94,239,0.13)] transition-all duration-200 overflow-hidden"
            >
              <div className="w-8 sm:w-10 flex items-center justify-center shrink-0 scale-[0.86] min-[375px]:scale-[0.92] sm:scale-100">
                <Icon />
              </div>
              <span
                aria-hidden="true"
                className="h-6 sm:h-7 w-[1px] bg-[#E2E8F0] group-hover:bg-[#CBD5E1] shrink-0 transition-colors duration-200"
              />
              <span className="text-[13.5px] min-[375px]:text-[14.5px] sm:text-[16.5px] font-bold tracking-[-0.015em] text-[#101B3A] truncate">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
