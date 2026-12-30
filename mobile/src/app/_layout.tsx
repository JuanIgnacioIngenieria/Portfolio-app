import { useFonts } from 'expo-font';
import { DarkTheme, SplashScreen, Stack, ThemeProvider, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { VideoBackground } from '@/components/VideoBackground';
import { colors } from '@/theme';

const VIDEO_TIMEOUT_MS = 3000;

// Every screen is transparent so that the shared video stays visible behind them.
const transparentTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: 'transparent' },
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const pathname = usePathname();
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [fontsLoaded, fontsError] = useFonts({
    PoppinsBold: require('@/assets/fonts/Poppins-Bold.ttf'),
    PoppinsExtraBold: require('@/assets/fonts/Poppins-ExtraBold.ttf'),
    PoppinsMedium: require('@/assets/fonts/Poppins-Medium.ttf'),
  });
  const areFontsReady = fontsLoaded || fontsError !== null;

  // Without the video the app still opens, over the plain background color.
  useEffect(() => {
    const timeout = setTimeout(() => setIsVideoReady(true), VIDEO_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (areFontsReady && isVideoReady) {
      SplashScreen.hide();
    }
  }, [areFontsReady, isVideoReady]);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      {pathname !== '/portfolio' && <VideoBackground onReady={() => setIsVideoReady(true)} />}
      {areFontsReady && (
        <ThemeProvider value={transparentTheme}>
          <Stack screenOptions={{ animation: 'fade', headerShown: false }} />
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
