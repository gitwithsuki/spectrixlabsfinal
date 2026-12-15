import { useId } from "react";

export default function SpectraLogo({ size = 28 }: { size?: number }) {
  const uid = useId().replace(/:/g, "");
  const g = `spectra-grad-${uid}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="3" y1="3" x2="29" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="15" fill={`url(#${g})`} />
      <path
        d="M16 7 L18.2 13.8 L25 16 L18.2 18.2 L16 25 L13.8 18.2 L7 16 L13.8 13.8 Z"
        fill="#fff"
      />
      <circle cx="24" cy="8" r="1.8" fill="#fff" fillOpacity="0.9" />
    </svg>
  );
}
