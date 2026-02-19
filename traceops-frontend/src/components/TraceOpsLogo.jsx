import React from 'react';

/**
 * Lightweight SVG mark for TraceOps.
 * Used across Navbar/Sidebar/Reports to avoid emoji logos.
 */
const TraceOpsLogo = ({ size = 40, className = '' }) => {
  const s = Number(size) || 40;
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="TraceOps logo"
      role="img"
    >
      <rect x="6" y="6" width="52" height="52" rx="14" fill="#022C5A" />
      <path
        d="M32 16C27 19.5 22.5 20.8 20 21.3V32.2C20 43.1 27.9 49.1 32 50.8C36.1 49.1 44 43.1 44 32.2V21.3C41.5 20.8 37 19.5 32 16Z"
        stroke="white"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M26.5 33.5L30.3 37.3L38.5 29.1"
        stroke="white"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default TraceOpsLogo;

