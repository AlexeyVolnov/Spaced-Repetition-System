import {Configuration} from 'webpack-dev-server';
import {TModeBuilds} from './webpackTypes';

export function buildServer(mode: TModeBuilds): undefined | Configuration {
  if (mode === 'development') {
    return {
      port: 3001,
      open: true,
      hot: true,
      historyApiFallback: true,
    } satisfies Configuration;
  }
}