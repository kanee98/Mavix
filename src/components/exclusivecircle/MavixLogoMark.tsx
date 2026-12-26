'use client';

import { useId } from 'react';

interface MavixLogoMarkProps {
  className?: string;
}

export function MavixLogoMark({ className = 'w-16 h-16' }: MavixLogoMarkProps) {
  const uid = useId().replace(/:/g, '');
  const cyanId = `mCyanBlue-${uid}`;
  const deepId = `mDeepBlue-${uid}`;
  const purpleLightId = `mPurpleLight-${uid}`;
  const purpleDarkId = `mPurpleDark-${uid}`;

  return (
    <svg
      viewBox="0 0 120 105"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={cyanId} x1="12" y1="12" x2="55" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00e5ff" />
          <stop offset="100%" stopColor="#0066ff" />
        </linearGradient>
        <linearGradient id={deepId} x1="25" y1="20" x2="65" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0099ff" />
          <stop offset="100%" stopColor="#0044cc" />
        </linearGradient>
        <linearGradient
          id={purpleLightId}
          x1="55"
          y1="45"
          x2="108"
          y2="12"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9d4edd" />
          <stop offset="100%" stopColor="#7b2ff7" />
        </linearGradient>
        <linearGradient
          id={purpleDarkId}
          x1="108"
          y1="12"
          x2="65"
          y2="85"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6d28d9" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>
      {/* Left outer wing */}
      <polygon points="14,96 28,12 46,42 26,88" fill={`url(#${cyanId})`} />
      {/* Inner left shadow fold */}
      <polygon points="28,12 66,54 48,74 36,42" fill={`url(#${deepId})`} />
      {/* Center-right purple fold */}
      <polygon points="56,44 106,12 76,56 66,54" fill={`url(#${purpleLightId})`} />
      {/* Right outer purple wing */}
      <polygon points="106,12 88,68 62,84 76,46" fill={`url(#${purpleDarkId})`} />
    </svg>
  );
}
