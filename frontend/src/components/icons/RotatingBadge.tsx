import React from 'react';

interface RotatingBadgeProps {
  size?: number;
  isSmall?: boolean;
  className?: string;
  centerDiscClass?: string;
}

/**
 * Badge Putar Melingkar SVG (Rotating Project Demo Badge)
 * Berisi teks melingkar "PROJECT DEMO ✦ VIEW PROJECT ✦" dan segitiga pemutar.
 */
export function RotatingBadge({
  size = 96,
  isSmall = false,
  className,
  centerDiscClass,
}: RotatingBadgeProps) {
  const buttonSize = isSmall ? 40 : 48;
  const triangleSize = isSmall ? 13 : 16;
  const pathId = `projectBadgePath-${size}-${isSmall ? 'sm' : 'lg'}`;

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <defs>
          <path
            id={pathId}
            d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
          />
        </defs>
        <text
          fill="#1e3a8a"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.1px"
          fontFamily="var(--font-outfit), sans-serif"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            PROJECT DEMO ✦ VIEW PROJECT ✦
          </textPath>
        </text>
      </svg>

      <div
        className={centerDiscClass}
        style={{
          width: `${buttonSize}px`,
          height: `${buttonSize}px`,
        }}
      >
        <svg
          width={triangleSize}
          height={triangleSize}
          viewBox="0 0 24 24"
          fill="#1e3a8a"
          style={{ marginLeft: '2px' }}
        >
          <polygon points="5,3 19,12 5,21" />
        </svg>
      </div>
    </div>
  );
}

