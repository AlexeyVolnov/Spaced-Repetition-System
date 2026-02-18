import path from "node:path";
import { Configuration } from "webpack";
import dotenv from "dotenv";
import { devServer, TModeBuilds } from "./config/build/webpackTypes";
import { buildServer } from "./config/build/webpackServer";
import { buildModuleOptions } from "./config/build/webpackRules";
import { buildPlugins } from "./config/build/webpackPlugins";

const envFile = `.env.${process.env.NODE_ENV || "development"}`;
dotenv.config({ path: path.resolve(__dirname, envFile) });

const mode = (process.env.NODE_ENV as TModeBuilds) || "development";
const isDev = process.env.NODE_ENV === "development";

const webpackConfig: Configuration & devServer = {
  entry: path.resolve(__dirname, "src", "app", "index.tsx"),
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: `index.${isDev ? "" : "[contenthash]."}js`,
    clean: true,
    publicPath: isDev && !process.env.BUILD_DEV ? "/" : "./",
  },
  devServer: buildServer(mode),
  mode: mode,
  module: buildModuleOptions(mode),
  devtool: isDev && "inline-source-map",
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  plugins: buildPlugins(mode),
};
export default webpackConfig;
