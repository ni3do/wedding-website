// Hand-drawn-style floral SVG ornaments inspired by the Save the Date invitation.
// Each one is a self-contained inline SVG so we get crisp scaling and can
// recolor with the site's CSS variables.

import type { SVGProps } from 'react';

type Props = SVGProps<SVGSVGElement> & { mirrored?: boolean };

/**
 * Lavender + greenery sprig — used in the top corners of the hero.
 * Echoes the purple sprigs in the upper corners of the invitation.
 */
export function LavenderSprig({ mirrored, className, ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 180 220"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      {...rest}
    >
      {/* Stems */}
      <g fill="none" stroke="var(--sage)" strokeWidth="1.6" strokeLinecap="round" opacity="0.75">
        <path d="M30 200 C 50 150, 70 110, 95 70" />
        <path d="M30 200 C 55 170, 80 150, 115 130" />
        <path d="M30 200 C 45 180, 65 165, 80 155" />
      </g>
      {/* Leaves */}
      <g fill="var(--sage)" opacity="0.55">
        <ellipse cx="60" cy="155" rx="9" ry="4" transform="rotate(-30 60 155)" />
        <ellipse cx="78" cy="135" rx="10" ry="4" transform="rotate(-35 78 135)" />
        <ellipse cx="100" cy="115" rx="9" ry="3.5" transform="rotate(-40 100 115)" />
      </g>
      {/* Lavender clusters */}
      <g fill="var(--lavender)" opacity="0.85">
        <circle cx="95" cy="70" r="6" />
        <circle cx="100" cy="58" r="5" />
        <circle cx="88" cy="60" r="4.5" />
        <circle cx="92" cy="48" r="4" />
        <circle cx="105" cy="46" r="3.5" />
        <circle cx="98" cy="38" r="3" />
        <circle cx="115" cy="130" r="5" />
        <circle cx="120" cy="122" r="4" />
        <circle cx="108" cy="122" r="4" />
        <circle cx="113" cy="114" r="3.5" />
      </g>
      <g fill="var(--rose)" opacity="0.6">
        <circle cx="92" cy="52" r="2" />
        <circle cx="100" cy="42" r="1.6" />
        <circle cx="115" cy="125" r="1.8" />
      </g>
    </svg>
  );
}

/**
 * Cherry blossom branch — the pink blossoms framing the middle of the invitation.
 */
export function BlossomBranch({ mirrored, className, ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 220 160"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      {...rest}
    >
      {/* Branch */}
      <path
        d="M5 90 C 50 60, 100 70, 150 50 C 175 42, 195 38, 215 30"
        fill="none"
        stroke="#8a6a4f"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M70 80 C 80 100, 95 110, 110 115"
        fill="none"
        stroke="#8a6a4f"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Blossoms (5-petal motif) */}
      {[
        { cx: 30, cy: 85, r: 10 },
        { cx: 75, cy: 70, r: 12 },
        { cx: 110, cy: 115, r: 9 },
        { cx: 140, cy: 52, r: 11 },
        { cx: 180, cy: 38, r: 10 },
      ].map((b, i) => (
        <g key={i} transform={`translate(${b.cx} ${b.cy})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy={-b.r * 0.55}
              rx={b.r * 0.45}
              ry={b.r * 0.7}
              fill="var(--rose)"
              opacity="0.85"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r={b.r * 0.22} fill="var(--peach)" opacity="0.9" />
        </g>
      ))}
      {/* Buds */}
      <g fill="var(--rose-deep)" opacity="0.7">
        <circle cx="55" cy="78" r="3" />
        <circle cx="125" cy="58" r="2.5" />
        <circle cx="160" cy="44" r="2.5" />
      </g>
    </svg>
  );
}

/**
 * Bottom meadow — the dense wildflower garden along the bottom of the invitation.
 * Use as a horizontal band at the foot of the hero.
 */
export function MeadowBand({ className, ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 800 200"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      className={className}
      {...rest}
    >
      {/* Grasses / stems */}
      <g fill="none" stroke="var(--sage)" strokeWidth="1.4" strokeLinecap="round" opacity="0.75">
        <path d="M20 200 Q 25 130 35 80" />
        <path d="M60 200 Q 70 140 78 95" />
        <path d="M100 200 Q 110 150 120 110" />
        <path d="M150 200 Q 160 130 170 70" />
        <path d="M210 200 Q 220 150 230 100" />
        <path d="M260 200 Q 270 130 280 80" />
        <path d="M320 200 Q 325 140 330 90" />
        <path d="M380 200 Q 390 140 400 90" />
        <path d="M440 200 Q 445 150 450 100" />
        <path d="M500 200 Q 510 130 520 75" />
        <path d="M560 200 Q 570 150 580 105" />
        <path d="M620 200 Q 630 140 640 85" />
        <path d="M680 200 Q 685 150 690 100" />
        <path d="M740 200 Q 750 140 760 90" />
        <path d="M780 200 Q 790 160 795 120" />
      </g>
      {/* Leaves */}
      <g fill="var(--sage)" opacity="0.55">
        <ellipse cx="40" cy="140" rx="14" ry="5" transform="rotate(-25 40 140)" />
        <ellipse cx="170" cy="150" rx="20" ry="6" transform="rotate(20 170 150)" />
        <ellipse cx="330" cy="160" rx="16" ry="5" transform="rotate(-30 330 160)" />
        <ellipse cx="520" cy="155" rx="18" ry="5" transform="rotate(25 520 155)" />
        <ellipse cx="690" cy="150" rx="20" ry="6" transform="rotate(-20 690 150)" />
      </g>
      {/* Cornflowers (blue) */}
      {[
        { x: 35, y: 80, s: 1 },
        { x: 230, y: 100, s: 0.9 },
        { x: 640, y: 85, s: 1.1 },
      ].map((f, i) => (
        <g key={`cf-${i}`} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path
              key={a}
              d="M0 -14 L -3 -8 L 0 -4 L 3 -8 Z"
              fill="var(--cornflower)"
              opacity="0.85"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="3" fill="var(--olive)" />
        </g>
      ))}
      {/* Peach poppy-like blooms */}
      {[
        { x: 120, y: 110, s: 1 },
        { x: 760, y: 95, s: 1.1 },
      ].map((f, i) => (
        <g key={`pe-${i}`} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-8"
              rx="6"
              ry="9"
              fill="var(--peach)"
              opacity="0.85"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="3" fill="var(--olive)" />
        </g>
      ))}
      {/* Pink lotus-like blooms */}
      {[
        { x: 280, y: 90, s: 1.1 },
        { x: 400, y: 95, s: 1 },
        { x: 580, y: 110, s: 0.9 },
      ].map((f, i) => (
        <g key={`lo-${i}`} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-10"
              rx="5"
              ry="11"
              fill="var(--rose)"
              opacity="0.78"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="3" fill="var(--peach)" />
        </g>
      ))}
      {/* Cream daisies */}
      {[
        { x: 460, y: 100, s: 1.2 },
        { x: 200, y: 130, s: 0.9 },
      ].map((f, i) => (
        <g key={`da-${i}`} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-8"
              rx="4"
              ry="9"
              fill="#f1e9d6"
              stroke="#d6c8a6"
              strokeWidth="0.5"
              opacity="0.95"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="3" fill="var(--peach)" />
        </g>
      ))}
      {/* Purple poppies */}
      {[
        { x: 350, y: 115, s: 1 },
        { x: 600, y: 100, s: 0.9 },
      ].map((f, i) => (
        <g key={`pu-${i}`} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-9"
              rx="6"
              ry="10"
              fill="var(--lavender)"
              opacity="0.85"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="3" fill="var(--olive)" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Tiny butterfly — one in pale blue, one in pale pink (matches the invitation).
 */
export function Butterfly({
  variant = 'rose',
  className,
  ...rest
}: Props & { variant?: 'rose' | 'cornflower' }) {
  const color = variant === 'cornflower' ? 'var(--cornflower)' : 'var(--rose)';
  return (
    <svg
      viewBox="0 0 60 50"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      <g opacity="0.75">
        <ellipse cx="20" cy="20" rx="14" ry="10" fill={color} opacity="0.6" />
        <ellipse cx="20" cy="32" rx="11" ry="8" fill={color} opacity="0.5" />
        <ellipse cx="40" cy="20" rx="14" ry="10" fill={color} opacity="0.6" />
        <ellipse cx="40" cy="32" rx="11" ry="8" fill={color} opacity="0.5" />
        <ellipse cx="30" cy="25" rx="1.5" ry="14" fill="var(--ink)" />
      </g>
    </svg>
  );
}

/**
 * Small ornamental divider — two short lines flanking a 5-petal flower.
 * Used between sections.
 */
export function FlowerDivider({ className }: { className?: string }) {
  return (
    <div className={`text-olive-soft flex items-center justify-center gap-3 ${className ?? ''}`}>
      <span className="divider-line" />
      <svg width="22" height="22" viewBox="-12 -12 24 24" aria-hidden>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-5"
            rx="2.4"
            ry="4"
            fill="var(--rose)"
            opacity="0.85"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="1.4" fill="var(--peach)" />
      </svg>
      <span className="divider-line" />
    </div>
  );
}
