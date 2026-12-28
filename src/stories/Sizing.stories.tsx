import type { Meta, StoryObj } from '@storybook/react';
import { SharinganSpinner } from '../index';

const meta = {
  title: 'Spinners/Sizing',
  component: SharinganSpinner,
  argTypes: {
    size: {
      control: 'text',
      description: 'Size token or pixel value',
    },
  },
} satisfies Meta<typeof SharinganSpinner>;

export default meta;

type Story = StoryObj<typeof meta>;

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
const VARIANTS = ['sharingan-3', 'mangekyou-itachi', 'rinnegan'] as const;

export const SizeTokens: Story = {
  args: { variant: 'sharingan-3' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {SIZES.map((size) => (
        <div key={size} style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ width: '50px', fontFamily: 'monospace', fontWeight: 'bold' }}>{size}</div>
          {VARIANTS.map((variant) => (
            <SharinganSpinner key={variant} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const CustomNumberSize: Story = {
  args: {
    variant: 'mangekyou-shisui',
    size: 120, // custom size in pixels
  },
  render: (args) => (
    <div>
      <p style={{ fontFamily: 'monospace', marginBottom: '1rem' }}>size={`{${args.size}}`}</p>
      <SharinganSpinner {...args} />
    </div>
  ),
};
