const injected = new Set<string>();

/**
 * Injects a CSS @keyframes rule into <head> exactly once.
 * SSR-safe: no-ops when `document` is undefined.
 */
export function injectKeyframes(name: string, css: string): void {
  if (injected.has(name) || typeof document === 'undefined') return;
  const style = document.createElement('style');
  style.setAttribute('data-uchiha-keyframes', name);
  style.textContent = `@keyframes ${name} { ${css} }`;
  document.head.appendChild(style);
  injected.add(name);
}
