'use client';

// Hand-drawn-style floral SVG ornaments inspired by the Save the Date invitation.
// Each one is theme-aware: cream theme renders the watercolor florals, akatsuki
// theme replaces them with Naruto motifs (kunais, sharingan, rinnegan, clouds).
//
// 'use client' is required because every export reads the current theme via
// useTheme(). Server components in sections like Schedule/Location can still
// import these — the client-boundary is contained here, not at the section level.

import type { SVGProps, MouseEventHandler } from 'react';
import { useTheme } from '@/app/components/theme/ThemeProvider';

type Props = SVGProps<SVGSVGElement> & { mirrored?: boolean };

// --- Akatsuki inline helpers ---------------------------------------------------
// These are <g> groups (not standalone SVGs) so they can be nested inside the
// existing viewBox of a parent floral component. Cream mode never renders these.

const STEEL_DARK = '#2a2a2a';
const WRAP_BROWN = '#3a2a18';
const A_RED = '#b3151f';
const PARCHMENT = '#e2c98a';

// Triangular kunai blade with center spine ridge, curved guard, wrapped
// handle with diagonal red bindings, and a ring pommel.
function MiniKunai({
  x,
  y,
  rotate = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Triangular blade — point at top, widens out, then tapers to guard */}
      <path
        d="M 0 -28 L 6.5 -8 L 5 12 L -5 12 L -6.5 -8 Z"
        fill="#a8a8a8"
        stroke={STEEL_DARK}
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
      {/* Center spine — bright highlight running down the blade */}
      <path d="M 0 -26 L 0 11" stroke="#e6e6e6" strokeWidth="0.7" opacity="0.85" />
      {/* Spine shadow — adds depth */}
      <path d="M 1 -22 L 1 9" stroke={STEEL_DARK} strokeWidth="0.3" opacity="0.4" />
      {/* Curved cross-guard */}
      <path d="M -5.5 12 Q 0 15 5.5 12 L 5.5 14 L -5.5 14 Z" fill={STEEL_DARK} />
      {/* Wrapped handle */}
      <rect x="-2.8" y="14" width="5.6" height="15" fill={WRAP_BROWN} />
      {/* Handle highlight */}
      <rect x="-2.8" y="14" width="1" height="15" fill="#5a3a22" opacity="0.6" />
      {/* Diagonal red bindings — crossed wraps */}
      {[16, 19, 22, 25].map((yy) => (
        <line
          key={yy}
          x1="-3"
          y1={yy}
          x2="3"
          y2={yy + 1.4}
          stroke={A_RED}
          strokeWidth="0.85"
          strokeLinecap="round"
        />
      ))}
      {/* Ring pommel */}
      <circle cx="0" cy="32" r="3.2" fill="none" stroke={WRAP_BROWN} strokeWidth="1.4" />
      <circle cx="0" cy="32" r="1.6" fill="#1a1a1a" />
    </g>
  );
}

// Four-point shuriken with bevel highlight and centered hole.
function MiniShuriken({
  x,
  y,
  scale = 1,
  rotate = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Main star body */}
      <path
        d="M 0 -13 L 4 -4 L 13 0 L 4 4 L 0 13 L -4 4 L -13 0 L -4 -4 Z"
        fill="#9a9a9a"
        stroke={STEEL_DARK}
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
      {/* Bevel highlight — two opposing blades catch light */}
      <path d="M 0 -13 L 4 -4 L 0 0 Z M 0 0 L -4 4 L 0 13 Z" fill="#cccccc" opacity="0.7" />
      {/* Center hole — drilled black */}
      <circle r="2.2" fill={STEEL_DARK} />
      <circle r="1.3" fill="#0d0d0d" />
    </g>
  );
}

// Akatsuki cloud — user-authored cumulus path, re-centered around (0,0).
// Baseline scale 0.12 matches the size of the previous MiniCloud helper.
function MiniCloud({
  x,
  y,
  scale = 1,
  mirrored = false,
}: {
  x: number;
  y: number;
  scale?: number;
  mirrored?: boolean;
}) {
  const s = scale * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${mirrored ? -s : s} ${s})`}>
      <path
        d="M -136 44 C -136 -36 -56 -36 -36 4 C -16 -76 104 -76 124 4 C 194 -6 204 104 124 104 L -86 104 C -146 104 -166 64 -136 44 Z"
        fill="#c40000"
        stroke="#000"
        strokeWidth="16"
        strokeLinejoin="round"
      />
    </g>
  );
}

// Sharingan — user-authored: red iris with three black-dot tomoe and an
// inner ring, re-centered around (0,0). Baseline scale 0.07 matches the
// previous helper's rendered size.
function MiniSharingan({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const s = scale * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="220" fill="#b30000" stroke="black" strokeWidth="20" />
      <circle cx="0" cy="0" r="70" fill="black" />
      <circle cx="0" cy="-136" r="30" fill="black" />
      <circle cx="-116" cy="74" r="30" fill="black" />
      <circle cx="116" cy="74" r="30" fill="black" />
      <circle cx="0" cy="0" r="170" fill="none" stroke="black" strokeWidth="12" />
    </g>
  );
}

// Rinnegan — user-authored: purple iris with five concentric ripple rings,
// re-centered around (0,0).
function MiniRinnegan({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const s = scale * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="220" fill="#7d5ba6" stroke="black" strokeWidth="20" />
      <circle cx="0" cy="0" r="180" fill="none" stroke="black" strokeWidth="10" />
      <circle cx="0" cy="0" r="140" fill="none" stroke="black" strokeWidth="10" />
      <circle cx="0" cy="0" r="100" fill="none" stroke="black" strokeWidth="10" />
      <circle cx="0" cy="0" r="60" fill="black" />
    </g>
  );
}

// Mangekyo Sharingan — user-authored: dark-red iris with a 10-point
// pinwheel star and a black pupil. Used as a more distinctive variant of
// the eye (e.g. inside the FlowerDivider in akatsuki mode).
function MiniMangekyo({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const s = scale * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="220" fill="#8b0000" stroke="black" strokeWidth="20" />
      <path
        d="M 0 -166 L 34 -46 L 164 -36 L 54 34 L 94 164 L 0 74 L -94 164 L -54 34 L -164 -36 L -34 -46 Z"
        fill="black"
      />
      <circle cx="0" cy="0" r="70" fill="black" />
    </g>
  );
}

// Madara emblem — user-authored (v2): dark disc with a red rhombus.
// Simpler and more graphic than the v1 — no center pip.
function MiniMadara({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const s = scale * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="220" fill="#111" />
      <path d="M 0 -176 L 144 0 L 0 176 L -144 0 Z" fill="#8b0000" />
    </g>
  );
}

// Konoha village symbol — user-authored: orange disc with a horizontal
// blue lens. Off-palette by design — a deliberate splash of colour against
// the dark akatsuki background, so it lands as an easter egg.
function MiniKonoha({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const s = scale * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="220" fill="#ff9900" />
      <path d="M -156 0 Q 0 -136 156 0 Q 0 136 -156 0 Z" fill="#0066cc" />
    </g>
  );
}

// Uchiha crest — user-authored fan shape, red top half over a white egg.
// Re-centered around (0,0). Vertical, taller than the eyes.
function MiniUchiha({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const s = scale * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M 0 -196 C 104 -196 174 -116 174 -16 C 174 104 64 194 0 194 C -64 194 -174 104 -174 -16 C -174 -116 -104 -196 0 -196 Z"
        fill="#ffffff"
        stroke="black"
        strokeWidth="16"
      />
      <path
        d="M 0 -196 C 104 -196 174 -116 174 -16 L -174 -16 C -174 -116 -104 -196 0 -196 Z"
        fill="#d40000"
      />
    </g>
  );
}

// Paper bomb / explosive tag — parchment rectangle with binding cord and
// bold suggestive marks.
function MiniPaperBomb({
  x,
  y,
  scale = 1,
  rotate = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Binding cord arch above */}
      <path
        d="M -7 -17 Q 0 -20 7 -17"
        fill="none"
        stroke={WRAP_BROWN}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* Cord ties */}
      <path d="M -3 -16 L -3 -12" stroke={WRAP_BROWN} strokeWidth="0.7" strokeLinecap="round" />
      <path d="M 3 -16 L 3 -12" stroke={WRAP_BROWN} strokeWidth="0.7" strokeLinecap="round" />
      {/* Tag body */}
      <rect
        x="-9"
        y="-12"
        width="18"
        height="26"
        fill={PARCHMENT}
        stroke={WRAP_BROWN}
        strokeWidth="0.8"
        rx="0.5"
      />
      {/* Inner border accent */}
      <rect
        x="-7.5"
        y="-10.5"
        width="15"
        height="23"
        fill="none"
        stroke={WRAP_BROWN}
        strokeWidth="0.4"
        opacity="0.55"
        rx="0.3"
      />
      {/* Bold suggestive marks — abstract strokes evoking inked characters */}
      <g stroke="#1a1a1a" strokeWidth="1.3" strokeLinecap="round" fill="none">
        <path d="M -5 -7 L 5 -7" />
        <path d="M -2 -4 L 2 -4" />
        <path d="M 0 -3 L 0 5" />
        <path d="M -4 2 L 4 2" />
        <path d="M -3 9 L 3 9" />
      </g>
    </g>
  );
}

// --- Layer 1 ambient hidden references (cream mode only) ---------------------
// Tiny three-tomoe arrangement, sized to read as a stamen pattern.
function HiddenTomoeStamen({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <circle cx="0" cy="-2.2" r="0.9" fill="var(--rose-deep)" opacity="0.85" />
          <path d="M -0.4 -2 Q -1.1 -0.9 -0.2 -0.5 Z" fill="var(--rose-deep)" opacity="0.85" />
        </g>
      ))}
    </g>
  );
}

// =============================================================================
// LavenderSprig — top corners of the hero
// =============================================================================
export function LavenderSprig({ mirrored, className, ...rest }: Props) {
  const { theme } = useTheme();
  return (
    <svg
      viewBox="0 0 180 220"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      {...rest}
    >
      {theme === 'akatsuki' ? <LavenderSprigAkatsuki /> : <LavenderSprigCream />}
    </svg>
  );
}

function LavenderSprigCream() {
  return (
    <>
      <g fill="none" stroke="var(--sage)" strokeWidth="1.6" strokeLinecap="round" opacity="0.75">
        <path d="M30 200 C 50 150, 70 110, 95 70" />
        <path d="M30 200 C 55 170, 80 150, 115 130" />
        <path d="M30 200 C 45 180, 65 165, 80 155" />
      </g>
      <g fill="var(--sage)" opacity="0.55">
        <ellipse cx="60" cy="155" rx="9" ry="4" transform="rotate(-30 60 155)" />
        <ellipse cx="78" cy="135" rx="10" ry="4" transform="rotate(-35 78 135)" />
        <ellipse cx="100" cy="115" rx="9" ry="3.5" transform="rotate(-40 100 115)" />
      </g>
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
    </>
  );
}

function LavenderSprigAkatsuki() {
  // Kunais hanging like lavender clusters — same gestural shape, weaponized
  return (
    <>
      <g fill="none" stroke="#4a4a4a" strokeWidth="1.6" strokeLinecap="round" opacity="0.75">
        <path d="M30 200 C 50 150, 70 110, 95 70" />
        <path d="M30 200 C 55 170, 80 150, 115 130" />
      </g>
      <MiniKunai x={95} y={70} rotate={20} scale={1.1} />
      <MiniKunai x={115} y={130} rotate={-15} scale={0.9} />
      <MiniCloud x={75} y={170} scale={0.7} />
    </>
  );
}

// =============================================================================
// PodSprig — vertical sprig at top-center of the hero
// =============================================================================
export function PodSprig({ mirrored, className, ...rest }: Props) {
  const { theme } = useTheme();
  return (
    <svg
      viewBox="0 0 80 140"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      {...rest}
    >
      {theme === 'akatsuki' ? <PodSprigAkatsuki /> : <PodSprigCream />}
    </svg>
  );
}

function PodSprigCream() {
  return (
    <>
      <path
        d="M40 138 C 38 110, 42 80, 40 40"
        fill="none"
        stroke="var(--sage)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M40 90 C 30 80, 20 75, 10 70"
        fill="none"
        stroke="var(--sage)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M40 75 C 52 65, 62 58, 70 50"
        fill="none"
        stroke="var(--sage)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <g fill="var(--sage)" opacity="0.85">
        <ellipse cx="40" cy="30" rx="4" ry="14" />
        <ellipse cx="10" cy="62" rx="3.2" ry="10" transform="rotate(-30 10 62)" />
        <ellipse cx="70" cy="42" rx="3.2" ry="10" transform="rotate(28 70 42)" />
      </g>
      <g fill="#7d8a64" opacity="0.5">
        <ellipse cx="41" cy="28" rx="1.4" ry="10" />
        <ellipse cx="10.5" cy="60" rx="1" ry="7" transform="rotate(-30 10.5 60)" />
        <ellipse cx="70.5" cy="40" rx="1" ry="7" transform="rotate(28 70.5 40)" />
      </g>
      <g fill="var(--sage)" opacity="0.55">
        <ellipse cx="34" cy="110" rx="6" ry="2.5" transform="rotate(-25 34 110)" />
        <ellipse cx="46" cy="120" rx="6" ry="2.5" transform="rotate(20 46 120)" />
      </g>
    </>
  );
}

function PodSprigAkatsuki() {
  // A vertical kunai hanging point-down, with a small paper bomb tied near it
  return (
    <>
      <path
        d="M40 138 C 38 110, 42 80, 40 40"
        fill="none"
        stroke="#4a4a4a"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
      <MiniKunai x={40} y={50} rotate={180} scale={1.1} />
      <MiniPaperBomb x={62} y={70} scale={0.6} rotate={15} />
    </>
  );
}

// =============================================================================
// BlossomBranch — cherry blossoms mid-side of the hero
// =============================================================================
export function BlossomBranch({ mirrored, className, ...rest }: Props) {
  const { theme } = useTheme();
  return (
    <svg
      viewBox="0 0 220 160"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      {...rest}
    >
      {theme === 'akatsuki' ? <BlossomBranchAkatsuki /> : <BlossomBranchCream />}
    </svg>
  );
}

function BlossomBranchCream() {
  return (
    <>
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
      <g fill="var(--rose-deep)" opacity="0.7">
        <circle cx="55" cy="78" r="3" />
        <circle cx="125" cy="58" r="2.5" />
        <circle cx="160" cy="44" r="2.5" />
      </g>
    </>
  );
}

function BlossomBranchAkatsuki() {
  // A trail of Akatsuki red clouds drifting along the branch path
  return (
    <>
      <MiniCloud x={35} y={85} scale={0.75} />
      <MiniCloud x={85} y={70} scale={0.9} />
      <MiniCloud x={115} y={108} scale={0.7} />
      <MiniCloud x={150} y={52} scale={0.85} />
      <MiniCloud x={190} y={38} scale={0.75} />
      <MiniShuriken x={62} y={92} scale={0.55} rotate={20} />
      <MiniShuriken x={170} y={70} scale={0.5} rotate={-15} />
    </>
  );
}

// =============================================================================
// MeadowBand — the dense wildflower garden at the foot of the hero
// =============================================================================
export function MeadowBand({ className, ...rest }: Props) {
  const { theme } = useTheme();
  return (
    <svg
      viewBox="0 0 800 200"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      className={className}
      {...rest}
    >
      {theme === 'akatsuki' ? <MeadowBandAkatsuki /> : <MeadowBandCream />}
    </svg>
  );
}

function MeadowBandCream() {
  return (
    <>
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
      <g fill="var(--sage)" opacity="0.55">
        <ellipse cx="40" cy="140" rx="14" ry="5" transform="rotate(-25 40 140)" />
        <ellipse cx="170" cy="150" rx="20" ry="6" transform="rotate(20 170 150)" />
        {/* Layer 1 ambient — this one is shaped as a Konoha leaf */}
        <path
          d="M 320 162
             Q 332 154 330 164
             Q 328 174 320 174
             Q 322 168 320 162 Z"
          opacity="0.85"
        />
        <ellipse cx="520" cy="155" rx="18" ry="5" transform="rotate(25 520 155)" />
        <ellipse cx="690" cy="150" rx="20" ry="6" transform="rotate(-20 690 150)" />
      </g>
      {/* Anchor anemones — the big cream blooms in the bottom corners */}
      {[
        { x: 65, y: 130, s: 2.4 },
        { x: 740, y: 135, s: 2.6 },
        { x: 250, y: 145, s: 1.8 },
      ].map((f, i) => (
        <g key={`an-${i}`} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
          {/* Layer 1 ambient — faint Akatsuki cloud behind the first anemone */}
          {i === 0 && (
            <g opacity="0.09">
              <path
                d="M -18 5 Q -20 -4 -12 -6 Q -8 -10 -2 -8 Q 4 -11 8 -8 Q 14 -10 16 -4 Q 20 0 16 6 Q 10 9 4 6 Q -2 9 -8 6 Q -14 9 -18 5 Z"
                fill="#b3151f"
              />
            </g>
          )}
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={`h-${a}`}
              cx="0"
              cy="-11"
              rx="9"
              ry="14"
              fill="#fbf3df"
              opacity="0.5"
              transform={`rotate(${a})`}
            />
          ))}
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-10"
              rx="7"
              ry="12"
              fill="#f6ecd2"
              stroke="#d4c294"
              strokeWidth="0.6"
              opacity="0.95"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="4" fill="var(--peach)" />
          <circle r="2" fill="#b87340" opacity="0.85" />
        </g>
      ))}
      {/* Cornflowers (blue) */}
      {[
        { x: 35, y: 80, s: 1, secret: false },
        { x: 175, y: 90, s: 0.85, secret: false },
        { x: 230, y: 100, s: 0.9, secret: false },
        { x: 430, y: 75, s: 0.95, secret: true },
        { x: 640, y: 85, s: 1.1, secret: false },
        { x: 720, y: 95, s: 0.8, secret: false },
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
          {/* Layer 1 ambient — one cornflower's center is 3 tiny tomoe */}
          {f.secret ? (
            <HiddenTomoeStamen x={0} y={0} scale={1.2} />
          ) : (
            <circle r="3" fill="var(--olive)" />
          )}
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
    </>
  );
}

function MeadowBandAkatsuki() {
  // A battlefield — kunais sticking up where stems were, shuriken scattered
  // like wildflowers, Sharingan + Rinnegan replacing the anchor anemones,
  // Akatsuki clouds drifting across, paper bombs interspersed.
  return (
    <>
      {/* Scattered kunais — vertical, blade-up like wildflower stems */}
      <MiniKunai x={45} y={110} rotate={-6} scale={1.1} />
      <MiniKunai x={120} y={120} rotate={4} scale={0.95} />
      <MiniKunai x={185} y={115} rotate={-3} scale={1.05} />
      <MiniKunai x={320} y={118} rotate={8} scale={1} />
      <MiniKunai x={385} y={108} rotate={-5} scale={1.1} />
      <MiniKunai x={485} y={120} rotate={3} scale={0.95} />
      <MiniKunai x={560} y={115} rotate={-7} scale={1.05} />
      <MiniKunai x={665} y={118} rotate={6} scale={1} />
      <MiniKunai x={725} y={112} rotate={-4} scale={1.1} />
      <MiniKunai x={780} y={120} rotate={5} scale={0.95} />

      {/* Shuriken scattered between */}
      <MiniShuriken x={75} y={75} scale={0.85} rotate={15} />
      <MiniShuriken x={225} y={80} scale={0.95} rotate={-20} />
      <MiniShuriken x={345} y={70} scale={0.8} rotate={10} />
      <MiniShuriken x={425} y={85} scale={0.9} rotate={25} />
      <MiniShuriken x={620} y={75} scale={0.95} rotate={-15} />
      <MiniShuriken x={755} y={85} scale={0.85} rotate={5} />

      {/* Paper bombs */}
      <MiniPaperBomb x={155} y={70} scale={0.75} rotate={-5} />
      <MiniPaperBomb x={500} y={65} scale={0.8} rotate={8} />

      {/* Akatsuki clouds drifting overhead */}
      <MiniCloud x={130} y={40} scale={0.7} />
      <MiniCloud x={300} y={35} scale={0.85} mirrored />
      <MiniCloud x={530} y={42} scale={0.75} />
      <MiniCloud x={695} y={38} scale={0.8} mirrored />

      {/* Anchor emblems — Sharingan (left), Konoha (center), Rinnegan (right).
          Positioned INSIDE the mobile viewport crop (the meadow's 4:1 viewBox
          uses `xMidYMax slice`, so on phones anything past x<140 or x>660 is
          cut off). All three read on mobile. */}
      <MiniSharingan x={210} y={135} scale={3.4} />
      <MiniKonoha x={400} y={145} scale={2.4} />
      <MiniRinnegan x={590} y={135} scale={3.4} />
    </>
  );
}

// =============================================================================
// Butterfly — tiny accent above the meadow
// =============================================================================
export function Butterfly({
  variant = 'rose',
  className,
  ...rest
}: Props & { variant?: 'rose' | 'cornflower' }) {
  const { theme } = useTheme();
  const color = variant === 'cornflower' ? 'var(--cornflower)' : 'var(--rose)';
  return (
    <svg
      viewBox="0 0 60 50"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      {theme === 'akatsuki' ? <ButterflyAkatsuki /> : <ButterflyCream color={color} />}
    </svg>
  );
}

function ButterflyCream({ color }: { color: string }) {
  return (
    <g opacity="0.75">
      <ellipse cx="20" cy="20" rx="14" ry="10" fill={color} opacity="0.6" />
      <ellipse cx="20" cy="32" rx="11" ry="8" fill={color} opacity="0.5" />
      <ellipse cx="40" cy="20" rx="14" ry="10" fill={color} opacity="0.6" />
      <ellipse cx="40" cy="32" rx="11" ry="8" fill={color} opacity="0.5" />
      <ellipse cx="30" cy="25" rx="1.5" ry="14" fill="var(--ink)" />
    </g>
  );
}

function ButterflyAkatsuki() {
  // Becomes a Uchiha crest, hovering where the butterfly used to flutter
  return <MiniUchiha x={30} y={25} scale={0.65} />;
}

// =============================================================================
// FlowerDivider — small ornamental divider under section titles
// =============================================================================
export function FlowerDivider({ className }: { className?: string }) {
  const { theme } = useTheme();
  return (
    <div className={`text-olive-soft flex items-center justify-center gap-3 ${className ?? ''}`}>
      <span className="divider-line" />
      <svg width="22" height="22" viewBox="-12 -12 24 24" aria-hidden>
        {theme === 'akatsuki' ? (
          // Mangekyo Sharingan — the user's 10-point-star variant. More
          // distinctive than the plain Sharingan for the small divider slot.
          <MiniMangekyo x={0} y={0} scale={0.65} />
        ) : (
          <g>
            {/* Layer 1 ambient — the divider's center is 3 tiny tomoe (cream mode) */}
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
            <HiddenTomoeStamen x={0} y={0} scale={1.4} />
          </g>
        )}
      </svg>
      <span className="divider-line" />
    </div>
  );
}

// =============================================================================
// CornerSprig — small accent for non-hero section corners
// =============================================================================
export function CornerSprig({
  mirrored,
  variant = 'rose',
  className,
  ...rest
}: Props & { variant?: 'rose' | 'cornflower' | 'lavender' | 'peach' }) {
  const { theme } = useTheme();
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      {...rest}
    >
      {theme === 'akatsuki' ? <CornerSprigAkatsuki /> : <CornerSprigCream variant={variant} />}
    </svg>
  );
}

function CornerSprigCream({ variant }: { variant: 'rose' | 'cornflower' | 'lavender' | 'peach' }) {
  const bloom =
    variant === 'cornflower'
      ? 'var(--cornflower)'
      : variant === 'lavender'
        ? 'var(--lavender)'
        : variant === 'peach'
          ? 'var(--peach)'
          : 'var(--rose)';
  return (
    <>
      <path
        d="M10 90 C 25 70, 40 55, 55 35"
        fill="none"
        stroke="var(--sage)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.75"
      />
      <g fill="var(--sage)" opacity="0.55">
        <ellipse cx="22" cy="74" rx="9" ry="3.5" transform="rotate(-30 22 74)" />
        <ellipse cx="40" cy="56" rx="8" ry="3" transform="rotate(-40 40 56)" />
        <ellipse cx="50" cy="44" rx="7" ry="2.6" transform="rotate(-45 50 44)" />
      </g>
      <circle cx="34" cy="62" r="2.2" fill="var(--rose-deep)" opacity="0.7" />
      <g transform="translate(55 32)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-6"
            rx="3.5"
            ry="6"
            fill={bloom}
            opacity="0.85"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="2" fill="var(--peach)" />
      </g>
    </>
  );
}

function CornerSprigAkatsuki() {
  // Mini kunai with red binding + Madara emblem as the accent
  return (
    <>
      <path
        d="M10 90 C 25 70, 40 55, 55 35"
        fill="none"
        stroke="#4a4a4a"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <MiniKunai x={55} y={35} rotate={-30} scale={0.85} />
      <MiniMadara x={25} y={70} scale={0.5} />
    </>
  );
}

// =============================================================================
// Bee — accent / secret trigger. Cream mode = bee; akatsuki mode = still a bee
// (narrative — the bee is the messenger that activates the theme).
// =============================================================================
export function Bee({
  mirrored,
  className,
  onClick,
  ...rest
}: Props & { onClick?: MouseEventHandler<SVGSVGElement> }) {
  const isTrigger = Boolean(onClick);
  return (
    <svg
      viewBox="0 0 40 28"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={!isTrigger}
      aria-label={isTrigger ? 'Geheimer Schalter' : undefined}
      role={isTrigger ? 'button' : undefined}
      tabIndex={isTrigger ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        isTrigger
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.(e as unknown as React.MouseEvent<SVGSVGElement>);
              }
            }
          : undefined
      }
      className={className}
      style={{
        ...(mirrored ? { transform: 'scaleX(-1)' } : {}),
        ...(isTrigger ? { cursor: 'pointer' } : {}),
      }}
      {...rest}
    >
      <g opacity="0.6">
        <ellipse cx="14" cy="9" rx="7" ry="4.5" fill="#e8ecf3" stroke="#a8b1c4" strokeWidth="0.4" />
        <ellipse cx="22" cy="9" rx="6" ry="4" fill="#e8ecf3" stroke="#a8b1c4" strokeWidth="0.4" />
      </g>
      <ellipse cx="20" cy="16" rx="9" ry="6" fill="#3a2a18" />
      <path d="M14 14 a 9 6 0 0 0 8 5 l 1 -3 a 9 6 0 0 1 -8 -5 z" fill="#e8b04a" />
      <path d="M22 11 a 9 6 0 0 1 6 4 l -2 3 a 9 6 0 0 0 -5 -3 z" fill="#e8b04a" />
      <circle cx="29" cy="15" r="3" fill="#3a2a18" />
      <path
        d="M30 13 q 2 -3 1 -5 M32 14 q 3 -2 4 -4"
        fill="none"
        stroke="#3a2a18"
        strokeWidth="0.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// =============================================================================
// Anemone — kept as a standalone export for direct use. Theme-aware:
// becomes a Sharingan in akatsuki mode.
// =============================================================================
export function Anemone({ className, ...rest }: Props) {
  const { theme } = useTheme();
  return (
    <svg
      viewBox="-22 -22 44 44"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      {theme === 'akatsuki' ? (
        <MiniSharingan x={0} y={0} scale={1.4} />
      ) : (
        <>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={`halo-${a}`}
              cx="0"
              cy="-11"
              rx="9"
              ry="14"
              fill="#fbf3df"
              opacity="0.55"
              transform={`rotate(${a})`}
            />
          ))}
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={`p-${a}`}
              cx="0"
              cy="-10"
              rx="7"
              ry="12"
              fill="#f6ecd2"
              stroke="#d4c294"
              strokeWidth="0.6"
              opacity="0.95"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="4" fill="var(--peach)" />
          <circle r="2" fill="#b87340" opacity="0.85" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <circle
              key={`s-${a}`}
              cx="0"
              cy="-3.2"
              r="0.6"
              fill="#7a4923"
              transform={`rotate(${a})`}
            />
          ))}
        </>
      )}
    </svg>
  );
}
