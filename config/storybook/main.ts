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
  staticDirs: ['../../public'],

  webpackFinal: async (config: webpack.Configuration) => {
    const srcPath = path.resolve(dirname, '..', '..', 'src');

    // Алиас

    /* eslint-disable no-param-reassign */
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': srcPath,
    };

    // Удаляем встроенное правило для SVG и ставим своё
    const rules = config.module!.rules!;
    const svgRuleIndex = rules.findIndex(
      (rule) =>
        typeof rule === 'object' &&
        rule !== null &&
        'test' in rule &&
        rule.test instanceof RegExp &&
        rule.test.test('.svg')
    );
    if (svgRuleIndex !== -1) {
      rules[svgRuleIndex] = {
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      };
    } else {
      rules.push({
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      });
    }

    // Файлы (шрифты, картинки)
    rules.push({
      test: /\.(png|jpg|gif|eot|ttf|woff|woff2)$/,
      type: 'asset/resource',
    });

    // CSS-модули (.module.scss)
    rules.push({
      test: /\.module\.s[ac]ss$/i,
      use: ['style-loader', { loader: 'css-loader', options: cssModulesOptions }, 'sass-loader'],
    });

    // Обычные SCSS (глобальные)
    rules.push({
      test: /\.s[ac]ss$/i,
      exclude: /\.module\.s[ac]ss$/i,
      use: ['style-loader', 'css-loader', 'sass-loader'],
    });

    return config;
  },
};

export default config;
