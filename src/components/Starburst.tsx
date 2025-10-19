import * as React from "react";

type Props = {
  className?: string;
  color?: string;     // fill color (default red)
  points?: number;    // number of spikes
  innerR?: number;    // inner radius
  outerR?: number;    // outer radius
  label?: string;     // text inside
};

export default function Starburst({
  className,
  color = "#E41513",
  points = 24,
  innerR = 90,
  outerR = 150,
  label = "LAUNCH READY",
}: Props) {
  // Build a starburst polygon
  const pts: string[] = [];
  const cx = 160;
  const cy = 160;
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const angle = (i / total) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 320 320"
      role="img"
      aria-label="Starburst badge"
      className={className}
    >
      <polygon points={pts.join(" ")} fill={color} />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="Space Grotesk, system-ui, sans-serif"
        fontWeight={700}
        fontSize={28}
        fill="#FFFFFF"
        letterSpacing="0.1em"
      >
        {label}
      </text>
    </svg>
  );
}
