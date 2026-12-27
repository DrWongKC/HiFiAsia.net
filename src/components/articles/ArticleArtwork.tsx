import { useId } from "react";

interface ArticleArtworkProps {
  readonly className?: string;
}

/**
 * Renders bespoke, high-DPI technical audiophile illustrations per equipment domain.
 * Uses unique `useId()` prefixes so SVG `<defs>` never collide across multiple cards.
 */
export function ArticleArtwork({ className }: ArticleArtworkProps) {
  const uid = useId().replace(/:/g, "");
  const gridId = `grid-${uid}`;
  const glowId = `glow-${uid}`;

  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id={gridId}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.07"
            strokeWidth="1"
          />
        </pattern>
        <radialGradient id={glowId} cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#df8f3f" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#5da896" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0c0d10" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="360" fill="#101217" />
      <rect width="640" height="360" fill={`url(#${gridId})`} />
      <rect width="640" height="360" fill={`url(#${glowId})`} />
    </svg>
  );
}
