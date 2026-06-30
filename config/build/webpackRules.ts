import {TModeBuilds} from './webpackTypes';
import {ModuleOptions} from 'webpack';
import miniCssExtractPlugin from 'mini-css-extract-plugin';
import {RuleSetRule} from 'webpack';
import {cssModulesOptions} from './cssModulesOptions';

export function scssModuleLoader(mode: TModeBuilds): RuleSetRule {
  const test = /\.s[ac]ss$/i;

  if (mode === 'development') {
    if (process.env.BUILD_DEV) {
      // build:dev - отдельные CSS файлы
      return {
        test,
        use: [
          miniCssExtractPlugin.loader,
          {loader: 'css-loader', options: cssModulesOptions},
          'sass-loader',
        ],
      };
    }
    if (!process.env.BUILD_DEV) {
      return {
        test,
        use: [
          'style-loader',
          {loader: 'css-loader', options: cssModulesOptions},
          'sass-loader',
        ],
      };
    }
  }

  // production - отдельные CSS файлы
  return {
    test,
    use: [
      miniCssExtractPlugin.loader,
      {loader: 'css-loader', options: cssModulesOptions},
      'sass-loader',
    ],
  };
}
export function buildModuleOptions(mode: TModeBuilds): ModuleOptions {
  const tsLoader = {
    test: /\.tsx?$/,
    use: [
      {loader: 'babel-loader'},
      {loader: 'ts-loader'},
    ],
  };

  const svgLoader = {
    test: /\.svg$/,
    use: ['@svgr/webpack'],
  };

  const fileLoader = {
    test: /\.(png|jpg|gif|eot|ttf|woff|woff2)$/,
    type: 'asset/resource',
  };



  if (mode === 'development') {
    return {
      rules: [scssModuleLoader(mode), tsLoader, svgLoader, fileLoader],
    } as ModuleOptions;
  }
  if (mode === 'production') {
    return {
      rules: [scssModuleLoader(mode), tsLoader, svgLoader, fileLoader],
    } as ModuleOptions;
  }

  return {};
}