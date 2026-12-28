/** CSS class namespace prefix for all internal styles */
export const NS = 'uchiha';

/** Size preset -> pixel mapping */
export const SIZE_MAP: Record<string, number> = {
  xs: 16, sm: 24, md: 32, lg: 48, xl: 64,
};

/** Default iris gradient stops (Sharingan red) */
export const DEFAULT_IRIS_COLORS = {
  light: '#ff4d4d',
  mid: '#d91212',
  dark: '#7f0c0c',
};

/** Default pattern/blade color (near-black) */
export const DEFAULT_PATTERN_COLOR = '#0c0a09';

/** Rinnegan iris gradient stops */
export const RINNEGAN_COLORS = {
  light: '#d1b8ff',
  midLight: '#a37df0',
  mid: '#7c3aed',
  dark: '#4c1d95',
  stroke: '#1e1b4b',
};

/**
 * Base animation durations per variant category (seconds).
 * Actual duration = baseDuration / speedMultiplier.
 */
export const BASE_DURATIONS: Record<string, number> = {
  'sharingan-1': 2.5,
  'sharingan-2': 2.2,
  'sharingan-3': 2.0,
  'mangekyou-itachi': 1.8,
  'mangekyou-sasuke': 3.0,
  'mangekyou-obito': 1.8,
  'mangekyou-madara': 2.5,
  'mangekyou-shisui': 1.6,
  'mangekyou-izuna': 2.0,
  'mangekyou-fugaku': 2.5,
  'mangekyou-indra': 3.0,
  'mangekyou-naori': 2.0,
  'mangekyou-naka': 1.5,
  'mangekyou-rai': 2.0,
  'mangekyou-shin': 2.0,
  'mangekyou-baru': 3.0,
  'mangekyou-sarada': 2.0,
  'mangekyou-hikari': 2.0,
  'mangekyou-madara-eternal': 1.5,
  'mangekyou-sasuke-eternal': 3.5,
  'rinnegan': 1.5,
};

/** Easing curves per variant */
export const EASINGS: Record<string, string> = {
  default: 'cubic-bezier(0.8, 0, 0.2, 1)',
  linear: 'linear',
  elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
};
