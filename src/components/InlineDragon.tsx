import * as React from "react";

type Props = { className?: string; color?: string; title?: string; desc?: string };

export default function InlineDragon({
  className,
  color = "#E41513",
  title = "Ornamental Dragon",
  desc = "Minimalist red line dragon inspired by vintage menu art",
}: Props) {
  return (
    <svg
      viewBox="0 0 360 720"
      role="img"
      aria-labelledby="dragonTitle dragonDesc"
      className={className}
    >
      <title id="dragonTitle">{title}</title>
      <desc id="dragonDesc">{desc}</desc>
      <g
        fill="none"
        stroke={color}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* spine */}
        <path d="M40 80 C120 60, 200 120, 300 80" />
        <path d="M300 80 C260 180, 320 260, 240 340 C180 400, 280 460, 220 520 C160 580, 260 640, 180 700" />
        {/* head */}
        <path d="M300 80 C310 70, 330 70, 338 84" />
        <path d="M338 84 C330 96, 312 100, 296 96" />
        <circle cx="315" cy="84" r="4" />
        {/* whiskers */}
        <path d="M296 96 L276 88" />
        <path d="M302 88 L284 78" />
        {/* belly swirls */}
        <path d="M260 180 c-24 20 -48 20 -72 0" />
        <path d="M232 238 c-22 18 -44 18 -66 0" />
        <path d="M212 300 c-20 16 -40 16 -60 0" />
        {/* claws (stylized) */}
        <path d="M248 168 l18 -12" />
        <path d="M236 228 l16 -10" />
        <path d="M220 288 l14 -8" />
        {/* tail tip */}
        <path d="M180 700 c6 -18 14 -26 28 -30" />
        {/* vertical guide rule (like poster) */}
        <line x1="20" y1="40" x2="20" y2="700" />
      </g>
    </svg>
  );
}
