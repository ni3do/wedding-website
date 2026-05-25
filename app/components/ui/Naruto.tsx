// Naruto / Akatsuki SVG primitives — used to replace floral motifs when
// the site is in akatsuki theme. Pure leaf SVGs; no theme awareness here
// (these only render when the parent has already decided we're in akatsuki).

import type { SVGProps } from 'react';

type Props = SVGProps<SVGSVGElement> & { mirrored?: boolean };

// Akatsuki signature red. Hardcoded — these primitives are the canonical
// Naruto look, not theme-driven.
const AKATSUKI_RED = '#b3151f';
const AKATSUKI_RED_DEEP = '#7a0d18';
const STEEL = '#8a8a8a';
const STEEL_DARK = '#2a2a2a';
const WRAP_BROWN = '#3a2a18';
const PARCHMENT = '#e2c98a';

/** Full Sharingan eye — red iris with three tomoe and a black pupil. */
export function Sharingan({ className, ...rest }: Props) {
  return (
    <svg
      viewBox="-15 -15 30 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      <circle r="14" fill={AKATSUKI_RED_DEEP} />
      <circle r="13" fill={AKATSUKI_RED} />
      <circle r="11.5" fill="none" stroke={AKATSUKI_RED_DEEP} strokeWidth="0.5" opacity="0.7" />
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <circle cx="0" cy="-8" r="2.6" fill="#000" />
          <path d="M -1.2 -7 Q -3.5 -3 -0.5 -1.5 Z" fill="#000" />
        </g>
      ))}
      <circle r="2.6" fill="#000" />
      <circle r="0.8" fill={AKATSUKI_RED} opacity="0.7" />
    </svg>
  );
}

/** Rinnegan — purple ripple eye with concentric rings. */
export function Rinnegan({ className, ...rest }: Props) {
  return (
    <svg
      viewBox="-15 -15 30 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      <circle r="14" fill="#3d3168" />
      <circle r="13" fill="#7b6dc6" />
      {[10.5, 8, 5.5, 3].map((r) => (
        <circle key={r} r={r} fill="none" stroke="#3d3168" strokeWidth="0.9" opacity="0.85" />
      ))}
      <circle r="1.4" fill="#1a1535" />
    </svg>
  );
}

/** Single tomoe — used in dividers and as ambient hidden references. */
export function TomoeIcon({ className, ...rest }: Props) {
  return (
    <svg
      viewBox="-10 -10 20 20"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      <circle r="9" fill="none" stroke={AKATSUKI_RED} strokeWidth="0.6" opacity="0.6" />
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <circle cx="0" cy="-5" r="1.8" fill={AKATSUKI_RED} />
          <path d="M -0.8 -4.5 Q -2.4 -2 -0.4 -1 Z" fill={AKATSUKI_RED} />
        </g>
      ))}
    </svg>
  );
}

/** Kunai — diamond blade, bound handle, ring pommel. */
export function Kunai({ mirrored, className, ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 24 70"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      {...rest}
    >
      {/* Blade */}
      <path d="M12 2 L 19 20 L 12 42 L 5 20 Z" fill={STEEL} stroke={STEEL_DARK} strokeWidth="0.6" />
      {/* Spine highlight */}
      <path d="M12 4 L 12 40" stroke="#d0d0d0" strokeWidth="0.5" opacity="0.7" />
      {/* Center line */}
      <path d="M12 4 L 12 40" stroke={STEEL_DARK} strokeWidth="0.3" opacity="0.4" />
      {/* Handle base / guard */}
      <rect x="9" y="42" width="6" height="2" fill={STEEL_DARK} />
      {/* Wrapped handle */}
      <rect x="10" y="44" width="4" height="16" fill={WRAP_BROWN} />
      {/* Red binding wraps */}
      {[46, 49, 52, 55].map((y) => (
        <line key={y} x1="9" y1={y} x2="15" y2={y} stroke={AKATSUKI_RED} strokeWidth="0.7" />
      ))}
      {/* Ring pommel */}
      <circle cx="12" cy="64" r="3.2" fill="none" stroke={WRAP_BROWN} strokeWidth="1.4" />
      {/* Dangling cord — tiny detail */}
      <path
        d="M 12 67 Q 14 70 12 72"
        fill="none"
        stroke={AKATSUKI_RED}
        strokeWidth="0.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Shuriken — 4-point steel star with center hole. */
export function Shuriken({ className, ...rest }: Props) {
  return (
    <svg
      viewBox="-15 -15 30 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      <path
        d="M 0 -13 L 3.5 -3.5 L 13 0 L 3.5 3.5 L 0 13 L -3.5 3.5 L -13 0 L -3.5 -3.5 Z"
        fill={STEEL}
        stroke={STEEL_DARK}
        strokeWidth="0.7"
      />
      {/* Bevel highlights */}
      <path d="M 0 -13 L 3.5 -3.5 L 0 0 Z M 0 0 L 3.5 3.5 L 0 13 Z" fill="#a8a8a8" opacity="0.6" />
      <circle r="1.8" fill={STEEL_DARK} />
    </svg>
  );
}

/** Paper bomb / explosive tag — parchment rectangle with kanji marks. */
export function PaperBomb({ className, ...rest }: Props) {
  return (
    <svg
      viewBox="-15 -20 30 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      {...rest}
    >
      {/* Binding cord above */}
      <path
        d="M -8 -16 Q 0 -19 8 -16"
        fill="none"
        stroke={WRAP_BROWN}
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <path
        d="M -3 -16 L -3 -12 M 3 -16 L 3 -12"
        stroke={WRAP_BROWN}
        strokeWidth="0.6"
        strokeLinecap="round"
      />
      {/* Tag */}
      <rect
        x="-9"
        y="-12"
        width="18"
        height="26"
        fill={PARCHMENT}
        stroke={WRAP_BROWN}
        strokeWidth="0.7"
        rx="0.5"
      />
      {/* Pseudo-kanji marks (just suggestive strokes) */}
      <g stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round" fill="none">
        <path d="M -5 -7 L 5 -7" />
        <path d="M -3 -4 L 3 -4" />
        <path d="M 0 -2 L 0 4" />
        <path d="M -4 1 L 4 1" />
        <path d="M -5 6 L 5 6" />
        <path d="M -3 9 L 3 9" />
      </g>
    </svg>
  );
}

/**
 * Akatsuki red cloud — the canonical 3-lobed cumulus silhouette,
 * red fill with white outline.
 */
export function AkatsukiCloud({ mirrored, className, ...rest }: Props) {
  return (
    <svg
      viewBox="-25 -15 50 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      {...rest}
    >
      <path
        d="M -20 6
           Q -22 -4 -14 -6
           Q -10 -12 -4 -9
           Q 2 -13 8 -9
           Q 14 -12 18 -6
           Q 22 -2 18 6
           Q 12 10 6 7
           Q 0 11 -6 7
           Q -12 10 -20 6 Z"
        fill={AKATSUKI_RED}
        stroke="#ffffff"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Konoha leaf — the village symbol's stylized leaf with a swirl tail. */
export function KonohaLeaf({ mirrored, className, ...rest }: Props) {
  return (
    <svg
      viewBox="-15 -15 30 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
      {...rest}
    >
      <path
        d="M 0 -12
           Q 8 -8 6 0
           Q 4 8 -2 8
           Q -1 4 -3 0
           Q -5 -4 0 -12 Z"
        fill="var(--sage)"
        opacity="0.7"
      />
      {/* Swirl tail */}
      <path
        d="M -2 8 Q -6 10 -8 6 Q -8 3 -5 4"
        fill="none"
        stroke="var(--sage)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
