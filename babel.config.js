module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // React Compiler plugin - this is what causes the issue
      ['babel-plugin-react-compiler', {}],
      // Unistyles babel plugin - required for Unistyles to work
      [
        'react-native-unistyles/plugin',
        {
          root: './src',
        },
      ],
    ],
  };
};
