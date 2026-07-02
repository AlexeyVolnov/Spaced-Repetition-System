import type { Meta, StoryObj } from '@storybook/react-webpack5';

import ErrorComponent from './ErrorComponent';

const meta = {
  title: 'Shared/ErrorComponent',
  component: ErrorComponent,
} satisfies Meta<typeof ErrorComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
