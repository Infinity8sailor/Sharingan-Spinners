import type { Meta, StoryObj } from '@storybook/react';
import { SharinganSpinner } from '../index';

const meta = {
  title: 'Spinners/Speed',
  component: SharinganSpinner,
  argTypes: {
    speed: {
      control: { type: 'range', min: 0.1, max: 4, step: 0.1 },
      description: 'Animation speed multiplier (1 = default)',
    },
  },
  args: {
    speed: 1,
  }
} satisfies Meta<typeof SharinganSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

const VARIANTS = ['sharingan-3', 'mangekyou-itachi', 'mangekyou-shisui'] as const;

export const SpeedControl: Story = {
  args: { variant: 'sharingan-3' },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <p style={{ fontFamily: 'monospace' }}>Current Speed Multiplier: {args.speed}x</p>
      <div style={{ display: 'flex', gap: '2rem' }}>
        {VARIANTS.map((variant) => (
          <div key={variant} style={{ textAlign: 'center' }}>
            <SharinganSpinner variant={variant} size="lg" speed={args.speed} />
            <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#666' }}>{variant}</div>
          </div>
        ))}
      </div>
    </div>
  ),
};
