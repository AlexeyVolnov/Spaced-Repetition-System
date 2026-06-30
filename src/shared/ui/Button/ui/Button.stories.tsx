import type { Meta, StoryObj } from '@storybook/react-webpack5';

import Button from '@/shared/ui/Button/ui/Button';

const meta = {
  component: Button,
  title: 'Shared/Button',
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['small', 'min', 'max'],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 'small',
  },
};
