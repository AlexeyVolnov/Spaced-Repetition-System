import HtmlWebpackPlugin from 'html-webpack-plugin';
import path from 'node:path';
import {DefinePlugin, ProgressPlugin} from 'webpack';
import {BundleAnalyzerPlugin} from 'webpack-bundle-analyzer';
import {WebpackPluginInstance} from 'webpack';
import {TModeBuilds} from './webpackTypes';
import miniCssExtractPlugin from 'mini-css-extract-plugin';



export function buildPlugins(mode: TModeBuilds): WebpackPluginInstance[] {
  const isDev = mode === 'development';
  const htmlWebpackPlugin = new HtmlWebpackPlugin({template: path.resolve(__dirname, 'template', 'index.html')});
  const definePlugin = new DefinePlugin({
    'process.env.API_URL': JSON.stringify(process.env.API_URL),
    'process.env.ASSET_PATH': JSON.stringify(process.env.ASSET_PATH),
  });
  const progressPlugin = new ProgressPlugin({
    activeModules: false,
    entries: true,
    handler(percentage, message, ...args) {
      console.log(`Выполненно ${(percentage * 100).toFixed(0)}%`, message, ...args);
    },
    modules: true,
    modulesCount: 5000,
    profile: false,
    dependencies: true,
    dependenciesCount: 10000,
    percentBy: null,
  });
  const bundleAnalyzerPlugin = new BundleAnalyzerPlugin({
    analyzerMode: 'static',
    openAnalyzer: true,
    reportFilename: 'bundle-report.html',
    statsOptions: {
      env: true,
      warnings: true,
    },
  });
  const miniCssPlugin = new miniCssExtractPlugin({
    filename: `style.${isDev ? '' : '[contenthash]'}.css`,
  });

  if (mode === 'development') {
    if (process.env.BUILD_DEV === 'true') {
      return [
        htmlWebpackPlugin,
        definePlugin,
        miniCssPlugin,
      ];
    }
    return [
      htmlWebpackPlugin,
      definePlugin,
    ];
  }

  if (mode === 'production') {
    return [
      htmlWebpackPlugin,
      miniCssPlugin,
      definePlugin,
      progressPlugin,
      bundleAnalyzerPlugin,
    ];
  }
  return []
}
