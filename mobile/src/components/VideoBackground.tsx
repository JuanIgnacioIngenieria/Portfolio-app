import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/theme';

type VideoBackgroundProps = {
  source?: number | null;
  style?: StyleProp<ViewStyle>;
};

export function VideoBackground({ source = null, style }: VideoBackgroundProps) {
  const player = useVideoPlayer(source, (videoPlayer) => {
    videoPlayer.loop = true;
    videoPlayer.muted = true;
    videoPlayer.play();
  });

  if (source === null) {
    return <View style={[styles.container, styles.fallback, style]} />;
  }

  return (
    <View pointerEvents="none" style={[styles.container, style]}>
      <VideoView
        player={player}
        contentFit="cover"
        nativeControls={false}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  fallback: {
    backgroundColor: colors.bg,
  },
});
