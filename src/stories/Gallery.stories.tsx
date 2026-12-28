import type { Meta, StoryObj } from '@storybook/react';
import { SharinganSpinner } from '../index';
import type { SharinganVariant } from '../types';

const meta = {
  title: 'Spinners/Gallery',
  component: SharinganSpinner,
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof SharinganSpinner>;

export default meta;

type Story = StoryObj<typeof meta>;

const VARIANTS: SharinganVariant[] = [
  'sharingan-1', 'sharingan-2', 'sharingan-3',
  'mangekyou-itachi', 'mangekyou-sasuke', 'mangekyou-obito',
  'mangekyou-madara', 'mangekyou-shisui', 'mangekyou-izuna',
  'mangekyou-fugaku', 'mangekyou-indra', 'mangekyou-naori',
  'mangekyou-naka', 'mangekyou-rai', 'mangekyou-shin',
  'mangekyou-baru', 'mangekyou-sarada', 'mangekyou-hikari',
  'mangekyou-madara-eternal', 'mangekyou-sasuke-eternal',
  'rinnegan',
  'evolve-1-to-2', 'evolve-2-to-3', 'evolve-3-to-itachi', 'evolve-2-to-obito'
];

export const AllVariants: Story = {
  args: { variant: 'sharingan-3' },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', padding: '1rem' }}>
      {VARIANTS.map((variant) => (
        <div key={variant} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '150px' }}>
          <div style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SharinganSpinner variant={variant} size="lg" />
          </div>
          <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', textAlign: 'center', color: '#666' }}>
            {variant}
          </span>
        </div>
      ))}
    </div>
  ),
};
