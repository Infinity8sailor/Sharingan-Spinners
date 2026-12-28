import type { Meta, StoryObj } from '@storybook/react';
import { SharinganSpinner } from '../index';

const meta = {
  title: 'Spinners/Animated',
  component: SharinganSpinner,
  argTypes: {
    animated: {
      control: 'boolean',
      description: 'Whether the spinner rotates',
    },
  },
  args: {
    animated: false,
    size: 'lg',
    variant: 'mangekyou-obito'
  }
} satisfies Meta<typeof SharinganSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ToggleAnimation: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <p style={{ fontFamily: 'monospace' }}>animated={String(args.animated)}</p>
      <SharinganSpinner {...args} />
      
      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f3f4f6', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 0.5rem 0' }}>Reduced Motion Notice</h4>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#4b5563' }}>
          If your operating system is set to "Prefers Reduced Motion", this spinner will automatically
          freeze regardless of the `animated` prop to prevent accessibility issues.
        </p>
      </div>
    </div>
  ),
};
