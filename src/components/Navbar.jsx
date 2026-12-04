import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import WebZenoLogo from './WebZenoLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Clients', href: '#clients' },
  { label: 'Stack', href: '#stack' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-transparent">
      <nav
        aria-label="Primary Navigation"
        className="fixed top-3 sm:top-4 left-3 right-3 sm:left-6 sm:right-6 z-[99999] max-w-[1240px] mx-auto flex items-center justify-between rounded-full bg-[#FFFFFF] border border-[#E2ECFF] pl-4 pr-3 sm:pl-6 sm:pr-7 lg:pl-[28px] lg:pr-9 h-[60px] sm:h-[74px] lg:h-[82px] shadow-[0_12px_32px_-8px_rgba(16,27,58,0.10),0_4px_14px_-2px_rgba(21,94,239,0.06)]"
      >
        {/* Left: WebZeno Logo */}
        <div className="flex items-center shrink-0">
          <WebZenoLogo imgClassName="w-[132px] min-[375px]:w-[144px] sm:w-[168px] lg:w-[190px]" />
        </div>

        {/* Navigation Links (balanced spacing from logo) */}
        <ul className="hidden lg:flex items-center lg:ml-10 xl:ml-16 lg:mr-auto gap-6 xl:gap-8">
          {NAV_LINKS.map((item) => (
            <li key={item.label} className="flex items-center">
              <a
                href={item.href}
                className={`relative inline-flex items-center py-2 text-[15.5px] xl:text-[16px] tracking-[-0.01em] transition-colors duration-200 ${
                  item.active
                    ? 'font-semibold text-[#0052EE]'
                    : 'font-medium text-[#111C38] hover:text-[#0052EE]'
                }`}
              >
                {item.label}
                {item.active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[1px] h-[2px] rounded-full bg-[#0052EE]"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Compact Blue Gradient Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 h-[38px] rounded-full bg-gradient-to-r from-[#0044DC] to-[#0064FF] hover:from-[#003BC4] hover:to-[#0054DB] px-5 text-[13.5px] font-semibold text-white shadow-[0_4px_12px_rgba(0,82,238,0.22)] hover:shadow-[0_6px_16px_rgba(0,82,238,0.32)] hover:-translate-y-[0.5px] active:translate-y-0 transition-all duration-200 group"
          >
            <span>Get Started</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={2.2}
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E2ECFF] text-[#101B3A] hover:bg-[#F3F7FF] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile / Tablet Collapsible Overlay Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl bg-[#FFFFFF] border border-[#E2ECFF] p-4 shadow-[0_14px_34px_-8px_rgba(16,27,58,0.12)]">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
                      item.active
                        ? 'bg-[#EEF4FF] font-semibold text-[#0052EE]'
                        : 'font-medium text-[#111C38] hover:bg-[#F3F7FF]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-3 pt-3 border-t border-[#EDF1F7] sm:hidden">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-1.5 h-[42px] rounded-full bg-gradient-to-r from-[#0044DC] to-[#0064FF] px-5 text-[14px] font-semibold text-white shadow-[0_4px_12px_rgba(0,82,238,0.22)]"
              >
                <span>Get Started</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
