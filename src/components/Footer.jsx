import React, { useState } from 'react';
import { X } from 'lucide-react';
import WebZenoLogo from './WebZenoLogo';
import { siteConfig } from '../config/siteConfig';

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

const LEGAL_CONTENT = {
  terms: {
    title: 'Terms & Conditions',
    body: 'All projects delivered by WebZeno are governed by mutually agreed milestones, scope documentation, and delivery timelines prior to kickoff.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'Information submitted through the WebZeno enquiry form is used solely to review your project request and communicate with you directly.',
  },
  refund: {
    title: 'Refund & Returns',
    body: 'Milestone payments cover dedicated engineering and design hours completed for each agreed phase. Any cancellation terms are outlined in your project agreement.',
  },
};

export default function Footer() {
  const [activeLegal, setActiveLegal] = useState(null);

  return (
    <footer className="relative w-full bg-gradient-to-b from-white via-[#F8FBFF] to-[#EEF4FF] border-t border-[#ECF2FC]">
      <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
        {/* Four Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 text-left">
          {/* Column 1 – Brand */}
          <div className="lg:col-span-4">
            <WebZenoLogo imgClassName="w-[148px] sm:w-[158px]" />
            <p className="mt-4 text-[14px] leading-[1.65] text-[#5B677E] max-w-[270px]">
              Crafting high-performing digital experiences that drive growth. Founded by{' '}
              <span className="font-semibold text-[#101B3A]">Subhan Ali</span>.
            </p>
          </div>

          {/* Column 2 – Company */}
          <div className="lg:col-span-2">
            <h3 className="text-[15px] font-bold text-[#101B3A] mb-4">Company</h3>
            <ul className="space-y-3 text-[14px] text-[#5B677E]">
              <li>
                <a href="#apart" className="hover:text-[#155EEF] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#clients" className="hover:text-[#155EEF] transition-colors">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#apart" className="hover:text-[#155EEF] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#155EEF] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 – Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[15px] font-bold text-[#101B3A] mb-4">Services</h3>
            <ul className="space-y-3 text-[14px] text-[#5B677E]">
              <li>
                <a href="#services" className="hover:text-[#155EEF] transition-colors">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#155EEF] transition-colors">
                  Mobile Apps
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#155EEF] transition-colors">
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#155EEF] transition-colors">
                  AI &amp; Automation
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 – Connect */}
          <div className="lg:col-span-3">
            <h3 className="text-[15px] font-bold text-[#101B3A] mb-4">Connect</h3>
            <p className="text-[14px] leading-[1.6] text-[#5B677E] max-w-[260px]">
              Join our network for the latest digital insights.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WebZeno on LinkedIn"
                className="w-10 h-10 rounded-[11px] bg-white border border-[#E2ECFF] shadow-[0_4px_12px_-4px_rgba(16,27,58,0.08)] flex items-center justify-center text-[#101B3A] hover:text-[#155EEF] hover:border-[#BFD6FF] hover:-translate-y-0.5 transition-all duration-200"
              >
                <LinkedInIcon />
              </a>
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WebZeno on Instagram"
                className="w-10 h-10 rounded-[11px] bg-white border border-[#E2ECFF] shadow-[0_4px_12px_-4px_rgba(16,27,58,0.08)] flex items-center justify-center text-[#101B3A] hover:text-[#155EEF] hover:border-[#BFD6FF] hover:-translate-y-0.5 transition-all duration-200"
              >
                <InstagramIcon />
              </a>
              <a
                href={siteConfig.socialLinks.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WebZeno on X"
                className="w-10 h-10 rounded-[11px] bg-white border border-[#E2ECFF] shadow-[0_4px_12px_-4px_rgba(16,27,58,0.08)] flex items-center justify-center text-[#101B3A] hover:text-[#155EEF] hover:border-[#BFD6FF] hover:-translate-y-0.5 transition-all duration-200"
              >
                <XIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Divider & Legal Row */}
        <div className="mt-12 pt-6 border-t border-[#E2ECFA] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#64748B]">
          <div>&copy; 2026 WebZeno. All rights reserved.</div>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={() => setActiveLegal(LEGAL_CONTENT.terms)}
              className="hover:text-[#155EEF] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => setActiveLegal(LEGAL_CONTENT.privacy)}
              className="hover:text-[#155EEF] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveLegal(LEGAL_CONTENT.refund)}
              className="hover:text-[#155EEF] transition-colors cursor-pointer"
            >
              Refund &amp; Returns
            </button>
          </div>
        </div>
      </div>

      {/* Legal Info Modal */}
      {activeLegal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B3A]/40 backdrop-blur-[2px] p-4"
          onClick={() => setActiveLegal(null)}
        >
          <div
            className="w-full max-w-[460px] rounded-[18px] bg-white border border-[#E2ECFF] p-6 shadow-[0_20px_48px_-12px_rgba(16,27,58,0.2)] text-left"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 id="legal-modal-title" className="text-[18px] font-bold text-[#101B3A]">
                {activeLegal.title}
              </h4>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveLegal(null)}
                className="w-8 h-8 rounded-lg border border-[#E2ECFF] flex items-center justify-center text-[#475467] hover:text-[#101B3A] hover:bg-[#F5F8FF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#475467]">
              {activeLegal.body}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
