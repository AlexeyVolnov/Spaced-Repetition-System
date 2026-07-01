import type { Preview } from '@storybook/react-webpack5';
import '@/app/styles/App.scss';
import { withTheme, withRouter, withI18n } from '@/shared/config/storybook/decorators';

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
  globalTypes: {
    locale: {
      name: 'Locale',
      description: 'Смена языка',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'ru', title: 'Russian' },
        ],
      },
    },
  },
  decorators: [withRouter, withI18n, withTheme],
};

export default preview;
