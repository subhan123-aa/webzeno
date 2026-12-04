import React from 'react';
import webzenoLogo from '../assets/webzeno-logo.png';

export default function WebZenoLogo({
  className = '',
  imgClassName = 'w-[145px] sm:w-[168px] lg:w-[190px]',
}) {
  return (
    <a
      href="#home"
      aria-label="WebZeno Home"
      className={`inline-flex items-center select-none focus:outline-none ${className}`}
    >
      <img
        src={webzenoLogo}
        alt="WebZeno"
        className={`block ${imgClassName} h-auto object-contain bg-transparent shrink-0`}
      />
    </a>
  );
}
