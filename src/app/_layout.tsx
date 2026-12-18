import { ThemeProvider, useTheme } from '@/theme/ThemeProvider';
import { Stack } from 'expo-router';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import '../global.css';

export default function RootLayout() {
  // const [showLaunchSplash, setShowLaunchSplash] = useState(true);

  // useEffect(() => {
  //   const timeout = setTimeout(() => setShowLaunchSplash(false), 900);
  //   return () => clearTimeout(timeout);
  // }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <RootNavigator />
        </ThemeProvider>
      </SafeAreaProvider>
      {/* {showLaunchSplash && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            zIndex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#000000',
          }}
        >
          <Image
            source={require('../../assets/images/splash-icon.png')}
            style={{ width: 120, height: 120 }}
            resizeMode="contain"
          />
        </View>
      )} */}
    </GestureHandlerRootView>
  );
}

function RootNavigator() {
  const { c } = useTheme();

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(c.bg).catch(() => {});
  }, [c.bg]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
        contentStyle: { backgroundColor: c.bg },
      }}
    >
      <Stack.Screen name="index" options={{ animation: 'none' }} />
    </Stack>
  );
}
