const fs = require('fs');
const { getPaths, edit } = require('@rescripts/utilities');

const isBabelLoader = (inQuestion) =>
  inQuestion && inQuestion.loader && inQuestion.loader.includes('babel-loader');

module.exports = [
  (config) => {
    edit(
      (babelLoaders) => {
        if (process.env.NODE_ENV === 'production') {
          // Strip out console.log if production build
          if (babelLoaders.options.plugins) {
            babelLoaders.options.plugins = [
              ...babelLoaders.options.plugins,
              ['transform-remove-console', { exclude: ['error', 'warn'] }],
            ];
          }
        }
        return babelLoaders;
      },
      getPaths(isBabelLoader, config),
      config,
    );
    return config;
  },
];
