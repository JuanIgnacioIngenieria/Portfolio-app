import { useFonts } from 'expo-font';
import { DarkTheme, SplashScreen, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { VideoBackground } from '@/components/VideoBackground';
import { useSession } from '@/lib/session';
import { colors } from '@/theme';

const VIDEO_TIMEOUT_MS = 3000;

// Every screen is transparent so that the shared video stays visible behind them.
const transparentTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: 'transparent' },
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const isSignedIn = useSession();
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [fontsLoaded, fontsError] = useFonts({
    PoppinsBold: require('@/assets/fonts/Poppins-Bold.ttf'),
    PoppinsExtraBold: require('@/assets/fonts/Poppins-ExtraBold.ttf'),
    PoppinsMedium: require('@/assets/fonts/Poppins-Medium.ttf'),
  });
  const isAppReady = (fontsLoaded || fontsError !== null) && isSignedIn !== undefined;

  // Without the video the app still opens, over the plain background color.
  useEffect(() => {
    const timeout = setTimeout(() => setIsVideoReady(true), VIDEO_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (isAppReady && (isSignedIn || isVideoReady)) {
      SplashScreen.hide();
    }
  }, [isAppReady, isSignedIn, isVideoReady]);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <VideoBackground isPaused={isSignedIn === true} onReady={() => setIsVideoReady(true)} />
      {isAppReady && (
        <ThemeProvider value={transparentTheme}>
          <Stack screenOptions={{ animation: 'fade', headerShown: false }}>
            <Stack.Protected guard={!isSignedIn} redirectTo="portfolio">
              <Stack.Screen name="index" />
              <Stack.Screen name="login" />
              <Stack.Screen name="register" />
              <Stack.Screen name="verify" />
              <Stack.Screen name="recover" />
            </Stack.Protected>
            <Stack.Protected guard={isSignedIn} redirectTo="login">
              <Stack.Screen name="portfolio" />
              <Stack.Screen name="under-construction" />
            </Stack.Protected>
            <Stack.Screen name="auth/reset" />
          </Stack>
        </ThemeProvider>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.bg,
    flex: 1,
  },
});
