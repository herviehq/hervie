process.env.EXPO_ROUTER_APP_ROOT = '../../app';

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      ['module:react-native-dotenv'],
      require.resolve('expo-router/babel'),
      'react-native-reanimated/plugin',
    ],
  };
};
