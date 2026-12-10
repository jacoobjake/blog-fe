import type { SVGAttributes } from "react";

/**
 * Kidney-shaped potato in the Lucide style (24px grid, stroke width from the
 * <svg>). Its colours are fixed, like an emoji: potato fill with dark ink for
 * the outline and eyes, so it looks the same on any background and theme.
 */
export default function PotatoIcon(props: SVGAttributes<SVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g transform="rotate(-18 12 12)">
        <path
          className="fill-potato stroke-highlight-foreground"
          d="M3.4 11.8c0-3.4 2.6-5.6 5.4-5 1.5.3 2.4 1 3.9.6 2.6-.8 6.2-1.4 7.6 1.6 1.2 2.6.8 5.6-1.2 7.6-2 2-5.4 2.6-8.6 2.4-3.9-.2-7.1-2.4-7.1-7.2z"
        />
        <path className="stroke-highlight-foreground" d="M6.8 12.2q.8-.5 1.6 0" />
        <path className="stroke-highlight-foreground" d="M15.4 10q.8-.5 1.6 0" />
        <circle
          className="fill-highlight-foreground"
          stroke="none"
          cx="13"
          cy="15"
          r=".9"
        />
      </g>
    </svg>
  );
}
