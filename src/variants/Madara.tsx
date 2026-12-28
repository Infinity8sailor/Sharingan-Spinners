import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import type { VariantInternalProps } from '../types';

export const Madara: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, invertBackground }) => {
  injectKeyframes('uchiha-spin-madara', '100% { transform: rotate(360deg); }');
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const animStyle = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-spin-madara ${2.5 / speed}s cubic-bezier(0.2, 0, 0.8, 1) infinite`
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
          
          <circle cx="50" cy="50" r="9" fill={patternColor} />
          {[0, 120, 240].map(a => <circle key={a} cx="50" cy="28" r="16" fill="none" stroke={patternColor} strokeWidth="7" transform={`rotate(${a} 50 50)`} />)}
        </g>
      </g>
    </EyeShell>
  );
};
