import type { ReactElement } from 'react'
import type { ArtKind } from '@/types'
import { cn } from '@/utils/cn'

/**
 * Abstract shapes in the style of beauty-brand editorial: soft arches, orbs and rings.
 * They stand in for photography and depict no product. Shapes use `currentColor` for the
 * main form and `--hi` (set by ArtTile) for the highlight. Replace with <img> tags when
 * real photography is ready.
 */
const body = 'fill-current'
const hi = 'fill-[var(--hi)]'
const stroke = 'stroke-current'

const shapes: Record<ArtKind, () => ReactElement> = {
  arch: () => (
    <>
      <path d="M44 276 V132 A76 76 0 0 1 196 132 V276 Z" className={body} />
      <path d="M80 276 V140 A40 40 0 0 1 160 140 V276 Z" className={hi} fillOpacity=".9" />
      <circle cx="120" cy="52" r="16" className={body} fillOpacity=".55" />
    </>
  ),
  orb: () => (
    <>
      <circle cx="120" cy="156" r="94" className={body} />
      <circle cx="164" cy="104" r="36" className={hi} fillOpacity=".9" />
      <ellipse
        cx="84"
        cy="128"
        rx="12"
        ry="30"
        transform="rotate(30 84 128)"
        className={hi}
        fillOpacity=".25"
      />
    </>
  ),
  pill: () => (
    <>
      <rect
        x="74"
        y="34"
        width="92"
        height="230"
        rx="46"
        transform="rotate(24 120 150)"
        className={body}
      />
      <circle cx="68" cy="232" r="36" className={hi} fillOpacity=".9" />
      <circle cx="182" cy="62" r="16" className={body} fillOpacity=".55" />
    </>
  ),
  petal: () => (
    <>
      {[
        { rotate: -42, opacity: 0.5 },
        { rotate: 42, opacity: 0.7 },
        { rotate: 0, opacity: 1 },
      ].map(({ rotate, opacity }) => (
        <ellipse
          key={rotate}
          cx="120"
          cy="152"
          rx="36"
          ry="102"
          transform={`rotate(${rotate} 120 262)`}
          className={body}
          fillOpacity={opacity}
        />
      ))}
      <circle cx="120" cy="262" r="12" className={hi} />
    </>
  ),
  ripple: () => (
    <>
      {[106, 78, 50].map((radius, index) => (
        <circle
          key={radius}
          cx="120"
          cy="150"
          r={radius}
          fill="none"
          strokeWidth="12"
          strokeOpacity={1 - index * 0.25}
          className={stroke}
        />
      ))}
      <circle cx="120" cy="150" r="20" className={body} />
    </>
  ),
  stack: () => (
    <>
      <rect x="36" y="202" width="168" height="66" rx="33" className={body} />
      <rect x="60" y="130" width="120" height="66" rx="33" className={body} fillOpacity=".75" />
      <rect x="88" y="58" width="64" height="66" rx="33" className={body} fillOpacity=".5" />
      <circle cx="120" cy="91" r="12" className={hi} />
    </>
  ),
  halo: () => (
    <>
      <circle cx="120" cy="150" r="88" fill="none" strokeWidth="28" className={stroke} />
      <circle cx="120" cy="150" r="48" className={hi} fillOpacity=".9" />
      <circle cx="120" cy="150" r="16" className={body} />
    </>
  ),
  wave: () => (
    <>
      {[
        { y: 70, opacity: 1 },
        { y: 130, opacity: 0.7 },
        { y: 190, opacity: 0.45 },
      ].map(({ y, opacity }) => (
        <path
          key={y}
          d={`M24 ${y} Q 72 ${y - 56} 120 ${y} T 216 ${y}`}
          fill="none"
          strokeWidth="26"
          strokeLinecap="round"
          strokeOpacity={opacity}
          className={stroke}
        />
      ))}
    </>
  ),
}

interface BrandArtProps {
  kind: ArtKind
  /** Accessible name. Leave out when the surrounding text already describes the tile. */
  label?: string
  className?: string
}

export function BrandArt({ kind, label, className }: BrandArtProps) {
  const Shape = shapes[kind]
  return (
    <svg
      viewBox="0 0 240 300"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('overflow-visible', className)}
    >
      <Shape />
    </svg>
  )
}
