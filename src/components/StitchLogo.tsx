"use client";

import { useId } from "react";

export default function StitchLogo({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const id = useId();
  const satWidth = size * 2.1;
  const stitchWidth = size * 3.8;
  const totalWidth = satWidth + stitchWidth + 2;
  const height = size * 1.4;
  const stitchX = satWidth + 2;

  // Stitch spacing
  const gap = size * 0.12;      // space between stitch lines
  const dashLen = size * 0.18;   // length of each stitch dash
  const dashGap = size * 0.08;   // gap between dashes
  const sw = size * 0.06;        // stroke width of each stitch

  return (
    <svg
      width={totalWidth}
      height={height}
      viewBox={`0 0 ${totalWidth} ${height}`}
      className={className}
      aria-label="SatStitch"
    >
      <defs>
        {/* Clip to STITCH letter shapes */}
        <clipPath id={`${id}-clip`}>
          <text
            x={stitchX}
            y={size * 1.05}
            fontSize={size}
            fontWeight="800"
            fontFamily="bebas-neue-pro, sans-serif"
            letterSpacing="0.02em"
          >
            STITCH
          </text>
        </clipPath>

        {/* Diagonal stitch pattern */}
        <pattern
          id={`${id}-stitches`}
          width={gap * 2}
          height={gap * 2}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0" y1="0"
            x2="0" y2={gap * 2}
            stroke="#f5f5f5"
            strokeWidth={sw}
            strokeDasharray={`${dashLen} ${dashGap}`}
            strokeLinecap="round"
          />
          <line
            x1={gap} y1="0"
            x2={gap} y2={gap * 2}
            stroke="#f5f5f5"
            strokeWidth={sw}
            strokeDasharray={`${dashLen} ${dashGap}`}
            strokeLinecap="round"
            strokeDashoffset={dashLen * 0.5}
          />
        </pattern>

        {/* Second layer — opposite diagonal for cross-stitch */}
        <pattern
          id={`${id}-stitches2`}
          width={gap * 2}
          height={gap * 2}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-45)"
        >
          <line
            x1="0" y1="0"
            x2="0" y2={gap * 2}
            stroke="#f5f5f5"
            strokeWidth={sw * 0.8}
            strokeDasharray={`${dashLen} ${dashGap}`}
            strokeLinecap="round"
          />
          <line
            x1={gap} y1="0"
            x2={gap} y2={gap * 2}
            stroke="#f5f5f5"
            strokeWidth={sw * 0.8}
            strokeDasharray={`${dashLen} ${dashGap}`}
            strokeLinecap="round"
            strokeDashoffset={dashLen * 0.5}
          />
        </pattern>
      </defs>

      {/* SAT in solid Bitcoin orange */}
      <text
        x="0"
        y={size * 1.05}
        fontSize={size}
        fontWeight="800"
        fontFamily="bebas-neue-pro, sans-serif"
        fill="#f7931a"
        letterSpacing="0.02em"
      >
        SAT
      </text>

      {/* STITCH filled with cross-stitch pattern */}
      <g clipPath={`url(#${id}-clip)`}>
        {/* Diagonal stitches */}
        <rect
          x={stitchX - 5}
          y="0"
          width={stitchWidth + 10}
          height={height}
          fill={`url(#${id}-stitches)`}
        />
        {/* Cross stitches */}
        <rect
          x={stitchX - 5}
          y="0"
          width={stitchWidth + 10}
          height={height}
          fill={`url(#${id}-stitches2)`}
        />
      </g>
    </svg>
  );
}
