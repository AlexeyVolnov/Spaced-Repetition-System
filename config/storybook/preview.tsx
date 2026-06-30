import type { Preview } from '@storybook/react-webpack5';
import '@/app/styles/App.scss';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  argTypes: {
    theme: {
      control: { type: 'select' },
      options: ['light', 'dark'],
    },
  },
  decorators: [
    (Story, { args }) => (
      <div className="app" data-theme={args.theme || 'dark'}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
