import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import type { VariantInternalProps } from '../types';

export const Fugaku: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, invertBackground }) => {
  injectKeyframes('uchiha-spin-fugaku', '100% { transform: rotate(360deg); }');
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const animStyle = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-spin-fugaku ${2.5 / speed}s cubic-bezier(0.8, 0, 0.2, 1) infinite`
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
          
          {[0, 120, 240].map(a => <circle key={a} cx="50" cy="18" r="10" fill={patternColor} transform={`rotate(${a} 50 50)`} />)}
          <circle cx="50" cy="50" r="8" fill={patternColor} />
          <circle cx="50" cy="50" r="28" fill="none" stroke={patternColor} strokeWidth="3" />
        </g>
      </g>
    </EyeShell>
  );
};
