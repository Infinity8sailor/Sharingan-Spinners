import React from 'react';
import { NS, DEFAULT_IRIS_COLORS } from '../constants';
import { generateGradientStops } from '../utils/colorUtils';

export interface EyeShellProps {
  id: string;
  size: number;
  color?: string;
  patternColor?: string;
  strokeColor?: string;
  className: string;
  style?: React.CSSProperties;
  ariaLabel: string;
  variant: string;
  invertBackground?: boolean;
  children: React.ReactNode;
}

export const EyeShell: React.FC<EyeShellProps> = ({
  id,
  size,
  color,
  patternColor = '#0c0a09',
  strokeColor = '#1a1a1a',
  className,
  style,
  ariaLabel,
  variant,
  invertBackground = false,
  children
}) => {
  const gradientId = `uchiha-grad-${id}`;
  
  let stops: [string, string, string];
  if (color) {
    stops = generateGradientStops(color);
  } else {
    stops = [DEFAULT_IRIS_COLORS.light, DEFAULT_IRIS_COLORS.mid, DEFAULT_IRIS_COLORS.dark];
  }

  return (
    <span 
      className={`${NS}-spinner ${NS}-spinner-${variant} ${className}`} 
      role="status" 
      aria-label={ariaLabel}
      aria-live="polite"
      style={{ 
        position: 'relative', 
        display: 'inline-flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        width: size, 
        height: size,
        ...style 
      }}
    >
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id={gradientId} cx="50%" cy="50%" r="50%" fx="35%" fy="35%">
            <stop offset="0%" stopColor={stops[0]} />
            <stop offset="60%" stopColor={stops[1]} />
            <stop offset="100%" stopColor={stops[2]} />
          </radialGradient>
        </defs>

        <circle 
          cx="50" 
          cy="50" 
          r="46" 
          fill={invertBackground ? patternColor : `url(#${gradientId})`} 
          stroke={strokeColor} 
          strokeWidth="3" 
        />
        
        <g>
          {children}
        </g>
      </svg>
    </span>
  );
};
