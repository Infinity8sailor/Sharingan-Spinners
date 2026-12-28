import React from 'react';
import { EyeShell } from '../../core/EyeShell';
import { PATHS } from '../../core/paths';
import { injectKeyframes } from '../../utils/injectKeyframes';
import { useReducedMotion } from '../../utils/useReducedMotion';
import type { VariantInternalProps } from '../../types';

export const Evolve2toObito: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, invertBackground }) => {
  injectKeyframes('uchiha-evolve-spin-fast', `0% { transform: rotate(0deg); animation-timing-function: cubic-bezier(0.5, 0, 0.2, 1); } 100% { transform: rotate(1440deg); }`);
  injectKeyframes('uchiha-crossfade-out', `0%, 35% { opacity: 1; } 50%, 100% { opacity: 0; }`);
  injectKeyframes('uchiha-crossfade-in', `0%, 35% { opacity: 0; transform: scale(0.8); } 55%, 100% { opacity: 1; transform: scale(1); }`);
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;
  const duration = 3.0 / speed;

  const shellAnim = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-evolve-spin-fast ${duration}s infinite`
  } : undefined;

  const baseOutAnim = shouldAnimate ? { transformOrigin: '50px 50px', animation: `uchiha-crossfade-out ${duration}s infinite` } : undefined;
  const evolvedInAnim = shouldAnimate ? { transformOrigin: '50px 50px', animation: `uchiha-crossfade-in ${duration}s infinite` } : undefined;

  return (
    <EyeShell id={id} size={size} color={color} patternColor={patternColor} className={className} style={style} ariaLabel={ariaLabel} variant={variant} invertBackground={invertBackground}>
      <g style={shellAnim}>
        
        <g style={baseOutAnim}>
          
        <circle cx="50" cy="50" r="26" fill="none" stroke={patternColor} strokeWidth="1.2" opacity="0.4" />
        <circle cx="50" cy="50" r="7.5" fill={patternColor} />
          {[0, 180].map(a => <g key={a} transform={`rotate(${a} 50 50)`}><path d={PATHS.tomoe} fill={patternColor} /></g>)}
        </g>
        <g style={evolvedInAnim}>
          <mask id={`uchiha-mask-${id}`}>
            <rect width="100" height="100" fill="white" />
            <circle cx="50" cy="50" r="14" fill="black" />
          </mask>
          <g mask={`url(#uchiha-mask-${id})`}>
            {[0, 120, 240].map(a => (
              <g key={a} transform={`rotate(${a} 50 50)`}>
                <path d={PATHS.obitoBlade1} fill={patternColor} />
                <path d={PATHS.obitoBlade2} fill={patternColor} />
              </g>
            ))}
            <circle cx="50" cy="50" r="7" fill={patternColor} />
          </g>
        </g>
      </g>
    </EyeShell>
  );
};
