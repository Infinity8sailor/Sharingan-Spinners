import type { Meta, StoryObj } from '@storybook/react';
import { SharinganSpinner } from '../index';

const meta = {
  title: 'Spinners/Theming',
  component: SharinganSpinner,
  argTypes: {
    color: { control: 'color', description: 'Override the iris gradient base color' },
    patternColor: { control: 'color', description: 'Override the inner pattern/blades color' },
    variant: {
      control: 'select',
      options: ['sharingan-3', 'mangekyou-itachi', 'mangekyou-sasuke', 'rinnegan'],
    }
  },
  args: {
    size: 'xl',
  }
} satisfies Meta<typeof SharinganSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultTheming: Story = {
  args: {
    variant: 'mangekyou-sasuke',
  },
};

export const CustomColors: Story = {
  args: {
    variant: 'mangekyou-itachi',
    color: '#3b82f6', // Blue
    patternColor: '#1e1b4b', // Dark blue blades
  },
};
