import { useId } from 'react';
let counter = 0;

/**
 * Returns a unique ID string for SVG defs (gradients, masks).
 * Uses React.useId() in React 18+, falls back to counter for SSR.
 */
export function useUniqueId(): string {
  try {
    return useId().replace(/:/g, '');
  } catch {
    return `uchiha-${++counter}`;
  }
}
