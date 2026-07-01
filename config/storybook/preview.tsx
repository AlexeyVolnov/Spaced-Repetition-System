import type { Preview } from '@storybook/react-webpack5';
import { Suspense, useEffect } from 'react';
import i18n from '@/shared/config/i18n/i18n';
import { I18nextProvider } from 'react-i18next';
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
  decorators: [
    (Story, context) => {
      const { locale } = context.globals;
      console.log(context);
      console.log(locale);
      useEffect(() => {
        i18n.changeLanguage(locale);
      }, [locale]);
      return (
        <Suspense fallback={<div>loading translations...</div>}>
          <I18nextProvider i18n={i18n}>
            <div className="app" data-theme={context.args.theme || 'dark'}>
              <Story />
            </div>
          </I18nextProvider>
        </Suspense>
      );
    },
  ],
};

export default preview;
