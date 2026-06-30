export const cssModulesOptions = {
  modules: {
    mode: 'local' as const,
    auto: (resourcePath: string) => resourcePath.includes('.module.'),
    namedExport: false,
    exportLocalsConvention: 'asIs' as const,
    localIdentName: '[name]__[local]--[hash:base64:5]',
  },
};