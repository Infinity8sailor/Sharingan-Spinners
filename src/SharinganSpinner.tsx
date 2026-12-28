import React from 'react';
import { useUniqueId } from './utils/useUniqueId';
import { SIZE_MAP, DEFAULT_PATTERN_COLOR } from './constants';
import type { SharinganSpinnerProps, SharinganVariant, VariantInternalProps } from './types';

import { Sharingan } from './variants/Sharingan';
import { Itachi } from './variants/Itachi';
import { Sasuke } from './variants/Sasuke';
import { Obito } from './variants/Obito';
import { Madara } from './variants/Madara';
import { Shisui } from './variants/Shisui';
import { Izuna } from './variants/Izuna';
import { Fugaku } from './variants/Fugaku';
import { Indra } from './variants/Indra';
import { Naori } from './variants/Naori';
import { Naka } from './variants/Naka';
import { Rai } from './variants/Rai';
import { Shin } from './variants/Shin';
import { Baru } from './variants/Baru';
import { Sarada } from './variants/Sarada';
import { Hikari } from './variants/Hikari';
import { MadaraEternal } from './variants/MadaraEternal';
import { SasukeEternal } from './variants/SasukeEternal';
import { Rinnegan } from './variants/Rinnegan';

import { Evolve1to2 } from './variants/evolutions/Evolve1to2';
import { Evolve2to3 } from './variants/evolutions/Evolve2to3';
import { Evolve3toItachi } from './variants/evolutions/Evolve3toItachi';
import { Evolve2toObito } from './variants/evolutions/Evolve2toObito';

const VARIANT_MAP: Record<SharinganVariant, React.ComponentType<VariantInternalProps>> = {
  'sharingan-1': Sharingan,
  'sharingan-2': Sharingan,
  'sharingan-3': Sharingan,
  'sharingan': Sharingan,
  'mangekyou-itachi': Itachi,
  'mangekyou-sasuke': Sasuke,
  'mangekyou-obito': Obito,
  'mangekyou-kakashi': Obito,
  'mangekyou-madara': Madara,
  'mangekyou-shisui': Shisui,
  'mangekyou-izuna': Izuna,
  'mangekyou-fugaku': Fugaku,
  'mangekyou-indra': Indra,
  'mangekyou-naori': Naori,
  'mangekyou-naka': Naka,
  'mangekyou-rai': Rai,
  'mangekyou-shin': Shin,
  'mangekyou-baru': Baru,
  'mangekyou-sarada': Sarada,
  'mangekyou-hikari': Hikari,
  'mangekyou-madara-eternal': MadaraEternal,
  'mangekyou-sasuke-eternal': SasukeEternal,
  'rinnegan': Rinnegan,
  'evolve-1-to-2': Evolve1to2,
  'evolve-2-to-3': Evolve2to3,
  'evolve-3-to-itachi': Evolve3toItachi,
  'evolve-2-to-obito': Evolve2toObito,
  'sharingan-evolve-1-to-2': Evolve1to2,
  'sharingan-evolve-2-to-3': Evolve2to3,
  'sharingan-evolve-3-to-mangekyou': Evolve3toItachi,
  'sharingan-evolve-obito-2-to-mangekyou': Evolve2toObito,
};

export const SharinganSpinner: React.FC<SharinganSpinnerProps> = ({
  variant = 'sharingan-3',
  size = 'md',
  speed = 1,
  color,
  patternColor = DEFAULT_PATTERN_COLOR,
  animated = true,
  className = '',
  style,
  ariaLabel = 'Loading',
}) => {
  const id = useUniqueId();
  
  // Resolve size to pixels
  const resolvedSize = typeof size === 'number' ? size : (SIZE_MAP[size] || SIZE_MAP.md);
  
  // Resolve component
  const Component = VARIANT_MAP[variant] || Sharingan;
  
  // Determine tomoeCount if it's a base sharingan
  let tomoeCount: 1 | 2 | 3 | undefined;
  if (variant === 'sharingan-1') tomoeCount = 1;
  else if (variant === 'sharingan-2') tomoeCount = 2;
  else if (variant === 'sharingan-3' || variant === 'sharingan') tomoeCount = 3;

  return (
    <Component 
      id={id}
      size={resolvedSize}
      speed={speed}
      color={color}
      patternColor={patternColor}
      animated={animated}
      className={className}
      style={style}
      ariaLabel={ariaLabel}
      variant={variant}
      tomoeCount={tomoeCount}
    />
  );
};
