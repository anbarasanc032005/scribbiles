import React from 'react';

export default function ScribbilesLogo({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18.5" stroke="#9a6b3b" strokeWidth="1.2" fill="#0d241e" />
      <path
        d="M20 7.5C20 7.5 12.5 16.5 12.5 22.5C12.5 26.6421 15.8579 30 20 30C24.1421 30 27.5 26.6421 27.5 22.5C27.5 16.5 20 7.5 20 7.5Z"
        stroke="#dfc4a4"
        strokeWidth="1.4"
        fill="#0f5243"
      />
      <path
        d="M20 13.5L23.5 21L20 26.5L16.5 21L20 13.5Z"
        fill="#d8efe7"
        stroke="#f3e3cf"
        strokeWidth="0.9"
      />
      <circle cx="20" cy="20.5" r="1.4" fill="#9a6b3b" />
    </svg>
  );
}
