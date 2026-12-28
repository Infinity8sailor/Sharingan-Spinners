import React from 'react';
import { EyeShell } from '../../core/EyeShell';
import { PATHS } from '../../core/paths';
import { injectKeyframes } from '../../utils/injectKeyframes';
import { useReducedMotion } from '../../utils/useReducedMotion';
import type { VariantInternalProps } from '../../types';

export const Evolve1to2: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, invertBackground }) => {
  injectKeyframes('uchiha-evolve-spin-1to2', `0% { transform: rotate(0deg); animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1); } 100% { transform: rotate(1080deg); }`);
  injectKeyframes('uchiha-evolve-fadein', `0%, 40% { opacity: 0; transform: scale(0.5); } 60%, 100% { opacity: 1; transform: scale(1); }`);
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;
  const duration = 3.0 / speed;

  const shellAnim = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-evolve-spin-1to2 ${duration}s infinite`
  } : undefined;

  const newTomoeAnim = shouldAnimate ? { transformOrigin: '50px 50px', animation: `uchiha-evolve-fadein ${duration}s infinite` } : undefined;

  return (
    <EyeShell id={id} size={size} color={color} patternColor={patternColor} className={className} style={style} ariaLabel={ariaLabel} variant={variant} invertBackground={invertBackground}>
      <g style={shellAnim}>
        
        <circle cx="50" cy="50" r="26" fill="none" stroke={patternColor} strokeWidth="1.2" opacity="0.4" />
        <circle cx="50" cy="50" r="7.5" fill={patternColor} />
        <g transform="rotate(0 50 50)"><path d={PATHS.tomoe} fill={patternColor} /></g>
        <g style={newTomoeAnim}>
          <g transform="rotate(180 50 50)"><path d={PATHS.tomoe} fill={patternColor} /></g>
        </g>
      </g>
    </EyeShell>
  );
};
