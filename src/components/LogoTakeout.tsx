import * as React from "react";

type Props = {
  className?: string;
  color?: string; // defaults to Takeout red
  title?: string;
  desc?: string;
};

export default function LogoTakeout({
  className,
  color = "#E41513",
  title = "Takeout Creative Logo",
  desc = "Chinese takeout box with the KCTV Tower on the panel and TAKEOUT on the lid",
}: Props) {
  // Simple, bold, Mikkeller-esque geometry
  return (
    <svg
      viewBox="0 0 800 800"
      role="img"
      aria-labelledby="takeoutTitle takeoutDesc"
      className={className}
    >
      <title id="takeoutTitle">{title}</title>
      <desc id="takeoutDesc">{desc}</desc>

      {/* Lid panel */}
      <path
        d="M110 160 L690 250 L520 320 L120 235 Z"
        fill="none"
        stroke={color}
        strokeWidth={16}
        strokeLinejoin="round"
      />
      {/* TAKEOUT text on lid */}
      <text
        x="420"
        y="245"
        textAnchor="middle"
        fontFamily="Space Grotesk, system-ui, sans-serif"
        fontWeight={700}
        fontSize={92}
        fill={color}
      >
        TAKEOUT
      </text>

      {/* Box body */}
      <path
        d="M120 235 L150 650 L520 720 L520 320 Z"
        fill="none"
        stroke={color}
        strokeWidth={16}
        strokeLinejoin="round"
      />
      {/* Side panel + back edge */}
      <path
        d="M520 320 L690 250 L660 630 L520 720"
        fill="none"
        stroke={color}
        strokeWidth={16}
        strokeLinejoin="round"
      />

      {/* Handle wire */}
      <path
        d="M170 400 C240 360, 560 340, 640 360"
        fill="none"
        stroke={color}
        strokeWidth={16}
        strokeLinecap="round"
      />

      {/* Front flap graphic (bold triangular fold) */}
      <path
        d="M180 300 L470 360 L460 690 L210 640 Z"
        fill="none"
        stroke={color}
        strokeWidth={16}
        strokeLinejoin="round"
      />
      <path
        d="M210 640 L455 690"
        fill="none"
        stroke={color}
        strokeWidth={16}
      />

      {/* KCTV Tower on the front-right panel */}
      <g transform="translate(535,420) scale(0.85)" fill="none" stroke={color} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round">
        {/* base */}
        <path d="M0 220 L80 220" />
        {/* legs */}
        <path d="M10 220 L40 100 L70 220" />
        {/* cross-braces */}
        <path d="M20 180 L60 160" />
        <path d="M20 140 L60 120" />
        {/* platform */}
        <path d="M28 96 L52 96" />
        <rect x="24" y="78" width="32" height="16" />
        {/* mast */}
        <path d="M40 78 L40 20" />
        {/* small antenna bulbs */}
        <circle cx="40" cy="18" r="6" />
        <path d="M40 12 L40 0" />
      </g>
    </svg>
  );
}
