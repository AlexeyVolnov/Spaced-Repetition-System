import { Decorator } from '@storybook/react-webpack5';

export const withTheme: Decorator = (Story, context) => {
  return (
    <div className="app" data-theme={context.args.theme || 'dark'}>
      <Story />
    </div>
  );
};
