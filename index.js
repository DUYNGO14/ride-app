const { LogBox } = require('react-native');
LogBox.ignoreLogs([
  'ImageBackground is deprecated',
  'Sending `onAnimatedValueUpdate` with no listeners registered',
]);

require('expo-router/entry');
