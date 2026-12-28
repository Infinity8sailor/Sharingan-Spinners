import React from 'react';

/** All available spinner variant identifiers */
export type SharinganVariant =
  // Tier 1 — Base Sharingan
  | 'sharingan-1' | 'sharingan-2' | 'sharingan-3'
  | 'sharingan' // alias for sharingan-3
  // Tier 2 — Mangekyou
  | 'mangekyou-itachi' | 'mangekyou-sasuke'
  | 'mangekyou-obito' | 'mangekyou-kakashi' // kakashi = alias for obito
  | 'mangekyou-madara' | 'mangekyou-shisui'
  | 'mangekyou-izuna' | 'mangekyou-fugaku'
  | 'mangekyou-indra' | 'mangekyou-naori'
  | 'mangekyou-naka' | 'mangekyou-rai'
  | 'mangekyou-shin' | 'mangekyou-baru'
  | 'mangekyou-sarada' | 'mangekyou-hikari'
  // Tier 3 — Eternal
  | 'mangekyou-madara-eternal' | 'mangekyou-sasuke-eternal'
  // Tier 4 — Beyond
  | 'rinnegan'
  // Tier 5 — Evolution transitions
  | 'evolve-1-to-2' | 'evolve-2-to-3'
  | 'evolve-3-to-itachi' | 'evolve-2-to-obito'
  // Legacy aliases (backwards compat)
  | 'sharingan-evolve-1-to-2' | 'sharingan-evolve-2-to-3'
  | 'sharingan-evolve-3-to-mangekyou' | 'sharingan-evolve-obito-2-to-mangekyou';

/** Public props for the main SharinganSpinner component */
export interface SharinganSpinnerProps {
  /** Which eye design to render */
  variant: SharinganVariant;
  /** Preset size token OR custom pixel value */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  /** Animation speed multiplier (1 = default, 0.5 = half, 2 = double) */
  speed?: number;
  /** Override the primary iris color */
  color?: string;
  /** Override the blade/pattern color (default: near-black) */
  patternColor?: string;
  /** Whether the spinner is animated (default true). Set false for static rendering. */
  animated?: boolean;
  /** CSS class for the outer wrapper */
  className?: string;
  /** Inline styles for the outer wrapper */
  style?: React.CSSProperties;
  /** Custom ARIA label (default: "Loading") */
  ariaLabel?: string;
}

/** Internal props passed to each variant component (resolved from SharinganSpinnerProps) */
export interface VariantInternalProps {
  id: string;
  size: number;
  speed: number;
  color: string | undefined;
  patternColor: string;
  animated: boolean;
  className: string;
  style: React.CSSProperties | undefined;
  ariaLabel: string;
  variant: string;
  /** Tomoe count for base Sharingan variant */
  tomoeCount?: 1 | 2 | 3;
  invertBackground?: boolean;
}

