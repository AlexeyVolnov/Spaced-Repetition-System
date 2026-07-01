import type { StorybookConfig } from '@storybook/react-webpack5';
import webpack from 'webpack';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cssModulesOptions } from '../build/cssModulesOptions';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const config: StorybookConfig = {
  stories: ['../../src/**/*.mdx', '../../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-webpack5-compiler-swc',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  framework: '@storybook/react-webpack5',
  staticDirs:['../../public'],
  webpackFinal: async (config: webpack.Configuration) => {
    const srcPath = path.resolve(dirname, '..', '..', 'src');
    // eslint-disable-next-line no-param-reassign
    config.resolve = config.resolve || {};
    // eslint-disable-next-line no-param-reassign
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': srcPath,
    };
    config.module!.rules!.push({
      test: /\.s[ac]ss$/i,
      use: ['style-loader', { loader: 'css-loader', options: cssModulesOptions }, 'sass-loader'],
    });
    return config;
  },
};
export default config;
