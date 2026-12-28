import React from 'react';
import { EyeShell } from '../core/EyeShell';
import { injectKeyframes } from '../utils/injectKeyframes';
import { useReducedMotion } from '../utils/useReducedMotion';
import { RINNEGAN_COLORS, BASE_DURATIONS, EASINGS } from '../constants';
import type { VariantInternalProps } from '../types';

export const Rinnegan: React.FC<VariantInternalProps> = ({ id, size, color, patternColor, speed, animated, className, style, ariaLabel, variant, invertBackground }) => {
  injectKeyframes(
    'uchiha-rinnegan-glow',
    `0%, 100% { filter: drop-shadow(0 0 4px rgba(138, 97, 232, 0.45)); }
     50% { filter: drop-shadow(0 0 12px rgba(138, 97, 232, 0.85)); }`
  );
  injectKeyframes(
    'uchiha-rinnegan-wave',
    `0% { stroke: rgba(255, 255, 255, 0.1); stroke-width: 1.5; }
     20% { stroke: rgba(255, 255, 255, 0.9); stroke-width: 3.5; }
     100% { stroke: rgba(255, 255, 255, 0.1); stroke-width: 1.5; }`
  );

  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated !== false && !prefersReduced;

  const duration = BASE_DURATIONS.rinnegan / speed;

  const shellAnimStyle = shouldAnimate ? {
    animation: `uchiha-rinnegan-glow ${duration * 2}s ${EASINGS.default} infinite`
  } : undefined;

  const waveStyle = (delay: number) => shouldAnimate ? {
    transformOrigin: '50px 50px',
    animation: `uchiha-rinnegan-wave ${duration}s ${EASINGS.default} infinite`,
    animationDelay: `${delay}s`,
  } : undefined;

  // Use the provided color to derive stops, or default to Rinnegan purple
  // EyeShell generates a 3-stop gradient, so we pass mid purple as the base color
  const baseColor = color || RINNEGAN_COLORS.mid;

  return (
    <EyeShell 
      id={id} 
      size={size} 
      color={baseColor} 
      patternColor={patternColor} 
      strokeColor={RINNEGAN_COLORS.stroke}
      className={className} 
      style={{ ...style, ...shellAnimStyle }} 
      ariaLabel={ariaLabel} 
      variant={variant}
      invertBackground={invertBackground}
    >
      <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(30,27,75,0.5)" strokeWidth="2" style={waveStyle(0.4)} />
      <circle cx="50" cy="50" r="24" fill="none" stroke="rgba(30,27,75,0.5)" strokeWidth="2" style={waveStyle(0.2)} />
      <circle cx="50" cy="50" r="13" fill="none" stroke="rgba(30,27,75,0.5)" strokeWidth="2" style={waveStyle(0)} />
      <circle cx="50" cy="50" r="4" fill={patternColor === '#0c0a09' ? RINNEGAN_COLORS.stroke : patternColor} />
    </EyeShell>
  );
};
