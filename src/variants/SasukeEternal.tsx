import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { PATHS } from '../core/paths';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import type { VariantInternalProps } from '../types';

export const SasukeEternal: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant }) => {
  injectKeyframes('uchiha-spin-sasuke-eternal', '100% { transform: rotate(360deg); }');
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const animStyle = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-spin-sasuke-eternal ${3.5 / speed}s linear infinite`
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
        <polygon points={PATHS.sasukeEternalTriangle1} fill="none" stroke={`url(#uchiha-grad-${id})`} strokeWidth="4" strokeLinejoin="round" />
        <polygon points={PATHS.sasukeEternalTriangle2} fill="none" stroke={`url(#uchiha-grad-${id})`} strokeWidth="4" strokeLinejoin="round" />
        <polygon points={PATHS.sasukeEternalHexagon} fill="none" stroke={`url(#uchiha-grad-${id})`} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="50" cy="50" r="7" fill={`url(#uchiha-grad-${id})`} />
      </g>
    </EyeShell>
  );
};
