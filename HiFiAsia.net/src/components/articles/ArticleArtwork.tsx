import { useId } from 'react'
import type { ArtworkVariant } from '../../types/article.ts'
import { assertNever } from '../../utils/assertNever.ts'

interface ArticleArtworkProps {
  readonly variant: ArtworkVariant
  readonly className?: string
}

/**
 * Renders bespoke, high-DPI technical audiophile illustrations per equipment domain.
 * Uses unique `useId()` prefixes so SVG `<defs>` never collide across multiple cards.
 */
export function ArticleArtwork({ variant, className }: ArticleArtworkProps) {
  const uid = useId().replace(/:/g, '')
  const gridId = `grid-${uid}`
  const glowId = `glow-${uid}`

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

      {renderVariantGraphic(variant)}
    </svg>
  )
}

function renderVariantGraphic(variant: ArtworkVariant) {
  switch (variant) {
    case 'triode-tube':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect
            x="232"
            y="252"
            width="176"
            height="34"
            rx="6"
            fill="#191c24"
            stroke="#df8f3f"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <path
            d="M258 252V124c0-36 28-64 62-64s62 28 62 64v128"
            fill="rgba(255,255,255,0.03)"
            stroke="#eceae4"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <rect
            x="284"
            y="112"
            width="72"
            height="108"
            rx="8"
            fill="none"
            stroke="#df8f3f"
            strokeOpacity="0.7"
            strokeWidth="1.75"
          />
          <path
            d="M320 124v84M304 134v64M336 134v64"
            stroke="#f2ab61"
            strokeWidth="2"
          />
          <circle cx="320" cy="166" r="24" fill="#df8f3f" fillOpacity="0.24" />
          <path
            d="M286 286v18M308 286v22M332 286v22M354 286v18"
            stroke="#a8a49b"
            strokeWidth="2.5"
          />
          <path
            d="M90 180h90M460 180h90"
            stroke="#5da896"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
        </g>
      )

    case 'r2r-ladder':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect
            x="110"
            y="78"
            width="420"
            height="204"
            rx="10"
            fill="#14171f"
            stroke="#5da896"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <path
            d="M150 132h340M150 228h340"
            stroke="#a8a49b"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          {[180, 236, 292, 348, 404, 460].map((xPos, idx) => (
            <g key={xPos}>
              <line
                x1={xPos}
                y1="132"
                x2={xPos}
                y2="228"
                stroke="#df8f3f"
                strokeOpacity={0.35 + idx * 0.1}
                strokeWidth="1.5"
              />
              <rect
                x={xPos - 10}
                y="162"
                width="20"
                height="36"
                rx="3"
                fill="#1d212c"
                stroke="#df8f3f"
                strokeWidth="1.5"
              />
              <circle cx={xPos} cy="132" r="3.5" fill="#5da896" />
              <circle cx={xPos} cy="228" r="3.5" fill="#df8f3f" />
            </g>
          ))}
          <path
            d="M148 256h90l22-14h120l22 14h90"
            fill="none"
            stroke="#eceae4"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        </g>
      )

    case 'planar-driver':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse
            cx="320"
            cy="180"
            rx="104"
            ry="124"
            fill="#151820"
            stroke="#eceae4"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          <ellipse
            cx="320"
            cy="180"
            rx="80"
            ry="98"
            fill="none"
            stroke="#df8f3f"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          {[-48, -32, -16, 0, 16, 32, 48].map((offset) => (
            <line
              key={offset}
              x1={320 + offset}
              y1="96"
              x2={320 + offset}
              y2="264"
              stroke="#df8f3f"
              strokeOpacity="0.75"
              strokeWidth="2"
            />
          ))}
          <path
            d="M272 96h16v168h16V96h16v168h16V96h16v168h16"
            fill="none"
            stroke="#5da896"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <circle
            cx="320"
            cy="180"
            r="142"
            fill="none"
            stroke="#5da896"
            strokeOpacity="0.22"
            strokeDasharray="5 8"
          />
        </g>
      )

    case 'horn-waveguide':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M140 162h54c68 0 132-44 198-96v228c-66-52-130-96-198-96h-54z"
            fill="rgba(223, 143, 63, 0.1)"
            stroke="#df8f3f"
            strokeWidth="2"
          />
          <rect
            x="98"
            y="144"
            width="42"
            height="72"
            rx="6"
            fill="#1a1d25"
            stroke="#eceae4"
            strokeOpacity="0.55"
            strokeWidth="1.75"
          />
          {[36, 76, 118].map((radius, idx) => (
            <path
              key={radius}
              d={`M ${String(410 + idx * 14)} ${String(180 - radius)} A ${String(radius)} ${String(radius)} 0 0 1 ${String(410 + idx * 14)} ${String(180 + radius)}`}
              fill="none"
              stroke="#5da896"
              strokeOpacity={0.75 - idx * 0.18}
              strokeWidth="2"
            />
          ))}
        </g>
      )

    case 'direct-drive':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle
            cx="286"
            cy="180"
            r="116"
            fill="#14171f"
            stroke="#eceae4"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
          {[96, 78, 60].map((r) => (
            <circle
              key={r}
              cx="286"
              cy="180"
              r={r}
              fill="none"
              stroke="#a8a49b"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
          ))}
          <circle
            cx="286"
            cy="180"
            r="34"
            fill="#df8f3f"
            fillOpacity="0.22"
            stroke="#df8f3f"
            strokeWidth="1.75"
          />
          <circle cx="286" cy="180" r="6" fill="#eceae4" />
          <circle
            cx="474"
            cy="108"
            r="26"
            fill="#1b1f29"
            stroke="#5da896"
            strokeWidth="1.75"
          />
          <path
            d="M474 108 424 226l-36 32"
            fill="none"
            stroke="#eceae4"
            strokeWidth="3"
          />
          <circle cx="474" cy="108" r="7" fill="#df8f3f" />
        </g>
      )

    case 'room-diffuser':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {[42, 92, 128, 64, 146, 108, 38, 108, 146, 64, 128, 92, 42].map(
            (height, index) => {
              const x = 148 + index * 27
              const y = 278 - height
              return (
                <rect
                  key={`${String(index)}-${String(height)}`}
                  x={x}
                  y={y}
                  width="20"
                  height={height}
                  rx="2"
                  fill={index % 2 === 0 ? '#1b1f29' : '#212632'}
                  stroke={index === 4 || index === 8 ? '#df8f3f' : '#5da896'}
                  strokeOpacity="0.65"
                  strokeWidth="1.35"
                />
              )
            },
          )}
          <path
            d="M116 96c64 24 132 0 204-20s140-4 204 20"
            fill="none"
            stroke="#df8f3f"
            strokeOpacity="0.5"
            strokeWidth="1.6"
            strokeDasharray="5 5"
          />
        </g>
      )

    default:
      return assertNever(variant, 'Unsupported artwork variant')
  }
}
