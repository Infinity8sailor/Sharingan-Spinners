import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import type { VariantInternalProps } from '../types';

export const Izuna: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, invertBackground }) => {
  injectKeyframes('uchiha-spin-izuna', '100% { transform: rotate(360deg); }');
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const animStyle = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-spin-izuna ${2 / speed}s linear infinite`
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
        
        <g >
          
          {[0, 120, 240].map(a => <rect key={a} x="44" y="10" width="12" height="40" rx="6" fill={patternColor} transform={`rotate(${a} 50 50)`} />)}
          <circle cx="50" cy="50" r="12" fill={patternColor} />
        </g>
      </g>
    </EyeShell>
  );
};
