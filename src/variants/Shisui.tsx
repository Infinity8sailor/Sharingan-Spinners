import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { PATHS } from '../core/paths';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import type { VariantInternalProps } from '../types';

export const Shisui: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, invertBackground }) => {
  injectKeyframes('uchiha-spin-shisui', '100% { transform: rotate(360deg); }');
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const animStyle = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-spin-shisui ${1.6 / speed}s cubic-bezier(0.8, 0, 0.2, 1) infinite`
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
          
          <mask id={`uchiha-mask-${id}`}>
            <rect width="100" height="100" fill="white" />
            {[0, 90, 180, 270].map(a => <path key={a} d={PATHS.shisuiCutout} fill="black" transform={`rotate(${a} 50 50)`} />)}
          </mask>
          <g mask={`url(#uchiha-mask-${id})`}>
            {[0, 90, 180, 270].map(a => <path key={a} d={PATHS.shisuiBlade} fill={patternColor} transform={`rotate(${a} 50 50)`} />)}
          </g>
          <circle cx="50" cy="50" r="8" fill={patternColor} />
        </g>
      </g>
    </EyeShell>
  );
};
