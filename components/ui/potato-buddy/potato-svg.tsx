import type { SVGProps } from "react";

const SKIN = "#C99A5B";
const OUTLINE = "#6E4A2A";
const SPOT = "#9E6E3C";
const HAT = "#F5C33B";
const HAT_BRIM = "#E3A91F";

/** The potato's body, face and hard hat; feet are drawn by the walker so they can move. */
export function PotatoBody({ blinking = false, ...props }: SVGProps<SVGSVGElement> & { blinking?: boolean }) {
  return (
    <svg viewBox="0 -10 64 62" fill="none" aria-hidden="true" {...props}>
      <path
        d="M9 30C5 19 12 7 26 5c9-1.5 14 1 21 1 9 0 14 7 13 17-1 12-9 23-27 24C18 48 12 40 9 30Z"
        fill={SKIN}
        stroke={OUTLINE}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="20" cy="14" rx="2.2" ry="1.6" fill={SPOT} />
      <ellipse cx="50" cy="34" rx="2.6" ry="1.8" fill={SPOT} />
      <ellipse cx="15" cy="34" rx="1.6" ry="1.2" fill={SPOT} />
      <circle cx="45" cy="13" r="1.3" fill={SPOT} />
      {blinking ? (
        <>
          <path d="M26 24h5M39 24h5" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="28.5" cy="24" rx="2.4" ry="3.2" fill="#22180F" />
          <ellipse cx="41.5" cy="24" rx="2.4" ry="3.2" fill="#22180F" />
          <circle cx="29.3" cy="22.6" r="0.9" fill="#fff" />
          <circle cx="42.3" cy="22.6" r="0.9" fill="#fff" />
        </>
      )}
      <ellipse cx="23" cy="31" rx="3.2" ry="2" fill="#E58C7A" opacity=".7" />
      <ellipse cx="47" cy="31" rx="3.2" ry="2" fill="#E58C7A" opacity=".7" />
      <path d="M31 31c2 2.6 6 2.6 8 0" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
      <g transform="rotate(-8 34 0)" stroke="#3A2A14" strokeWidth="2" strokeLinejoin="round">
        <path d="M19 4c0-8 6.5-13 15-13s15 5 15 13Z" fill={HAT} />
        <path d="M34 -9v13" stroke="#3A2A14" strokeWidth="1.6" />
        <path d="M27 -7.5c-1.6 2-2.4 5-2.4 11.5M41 -7.5c1.6 2 2.4 5 2.4 11.5" strokeWidth="1.2" opacity=".6" />
        <rect x="13" y="2.5" width="42" height="4.5" rx="2.25" fill={HAT_BRIM} />
      </g>
    </svg>
  );
}

/** Small potato glyph for the on/off switch. */
export function PotatoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 13.5C2.6 9 5.4 4.6 10.4 4c3.2-.4 5 .4 7.2.4 3 0 4.6 2.6 4.3 6-.4 4.6-3.4 8.6-9.6 9C7.6 19.6 5.2 17 4 13.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="10.5" cy="10.5" r="1" fill="currentColor" />
      <circle cx="15" cy="10.5" r="1" fill="currentColor" />
      <path d="M11 13.6c1 1 2.6 1 3.6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
