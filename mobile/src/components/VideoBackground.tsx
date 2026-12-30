import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { AppState, StyleSheet, View } from 'react-native';

const backgroundVideo = require('@/assets/videos/background.mp4');

type VideoBackgroundProps = {
  /** Pauses the video while other screens cover it. It stays loaded to come back at once. */
  isPaused: boolean;
  onReady: () => void;
};

export function VideoBackground({ isPaused, onReady }: VideoBackgroundProps) {
  const player = useVideoPlayer(backgroundVideo, (videoPlayer) => {
    videoPlayer.loop = true;
    videoPlayer.muted = true;
  });

  useEffect(() => {
    if (isPaused) {
      player.pause();
      return;
    }
    player.play();
    // iOS pauses the video in the background and does not resume it.
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        player.play();
      }
    });
    return () => subscription.remove();
  }, [isPaused, player]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <VideoView
        contentFit="cover"
        nativeControls={false}
        onFirstFrameRender={onReady}
        player={player}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}
