import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { PATHS } from '../core/paths';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import { BASE_DURATIONS, EASINGS } from '../constants';
import type { VariantInternalProps } from '../types';

export const Sharingan: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, tomoeCount = 3 }) => {
  injectKeyframes('uchiha-spin-sharingan', '100% { transform: rotate(360deg); }');
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const baseDuration = BASE_DURATIONS[`sharingan-${tomoeCount}`] || 2.0;

  const animStyle = shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-spin-sharingan ${baseDuration / speed}s ${EASINGS.default} infinite`
  } : undefined;

  const angles = tomoeCount === 1 ? [0] : tomoeCount === 2 ? [0, 180] : [0, 120, 240];

  return (
    <EyeShell id={id} size={size} color={color} patternColor={patternColor} className={className} style={style} ariaLabel={ariaLabel} variant={variant}>
      <g style={animStyle}>
        <circle cx="50" cy="50" r="26" fill="none" stroke={patternColor} strokeWidth="1.5" opacity="0.4" />
        <circle cx="50" cy="50" r="7.5" fill={patternColor} />
        {angles.map(a => (
          <g key={a} transform={`rotate(${a} 50 50)`}>
            <path d={PATHS.tomoe} fill={patternColor} />
          </g>
        ))}
      </g>
    </EyeShell>
  );
};
