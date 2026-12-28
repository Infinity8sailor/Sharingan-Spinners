import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import type { VariantInternalProps } from '../types';

export const Naori: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, invertBackground }) => {
  injectKeyframes('uchiha-spin-naori', '100% { transform: rotate(360deg); }');
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const animStyle = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-spin-naori ${2 / speed}s linear infinite`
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
          
          {[0, 120, 240].map(a => (
            <g key={a} transform={`rotate(${a} 50 50)`}>
              <line x1="50" y1="50" x2="50" y2="15" stroke={patternColor} strokeWidth="6" strokeLinecap="round" />
              <circle cx="50" cy="15" r="8" fill={patternColor} />
            </g>
          ))}
          <circle cx="50" cy="50" r="8" fill={patternColor} />
        </g>
      </g>
    </EyeShell>
  );
};
