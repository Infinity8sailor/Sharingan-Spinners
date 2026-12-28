import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { PATHS } from '../core/paths';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import type { VariantInternalProps } from '../types';

export const Itachi: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, invertBackground }) => {
  injectKeyframes('uchiha-spin-itachi', '100% { transform: rotate(360deg); }');
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const animStyle = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-spin-itachi ${1.8 / speed}s cubic-bezier(0.8, 0, 0.2, 1) infinite`
  } : undefined;

  return (
    <EyeShell 
      id={id} 
      size={size} 
      color={color} 
      patternColor={patternColor} className={className} 
      style={style} 
      ariaLabel={ariaLabel} 
      variant={variant}
      invertBackground={invertBackground}
    >
      <g style={animStyle}>
        
        <mask id={`uchiha-mask-${id}`}>
          <rect width="100" height="100" fill="white" />
          <circle cx="50" cy="50" r="14" fill="black" />
        </mask>
        <g mask={`url(#uchiha-mask-${id})`}>
          
          {[0, 120, 240].map(a => <path key={a} d={PATHS.itachiBlade} fill={patternColor} transform={`rotate(${a} 50 50)`} />)}
          <circle cx="50" cy="50" r="7" fill={patternColor} />
        </g>
      </g>
    </EyeShell>
  );
};
