import type { Meta, StoryObj } from '@storybook/react-webpack5';

import Loaders from './Loaders';

const meta = {
  title: 'shared/Loader',
  component: Loaders,
} satisfies Meta<typeof Loaders>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
