import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { PATHS } from '../core/paths';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import type { VariantInternalProps } from '../types';

export const Naka: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant }) => {
  injectKeyframes('uchiha-spin-naka', '100% { transform: rotate(360deg); }');
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const animStyle = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-spin-naka ${1.5 / speed}s cubic-bezier(0.8, 0, 0.2, 1) infinite`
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
      invertBackground={true}
    >
      <g style={animStyle}>
        {[0, 90, 180, 270].map(a => <path key={a} d={PATHS.nakaStar} fill={`url(#uchiha-grad-${id})`} transform={`rotate(${a} 50 50)`} />)}
        <circle cx="50" cy="50" r="7" fill={`url(#uchiha-grad-${id})`} />
      </g>
    </EyeShell>
  );
};
