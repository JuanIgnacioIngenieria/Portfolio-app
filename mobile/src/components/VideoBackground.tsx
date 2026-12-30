import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { AppState, StyleSheet, View } from 'react-native';

const backgroundVideo = require('@/assets/videos/background.mp4');

type VideoBackgroundProps = {
  onReady: () => void;
};

export function VideoBackground({ onReady }: VideoBackgroundProps) {
  const player = useVideoPlayer(backgroundVideo, (videoPlayer) => {
    videoPlayer.loop = true;
    videoPlayer.muted = true;
    videoPlayer.play();
  });

  // iOS pauses the video in the background and does not resume it.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        player.play();
      }
    });
    return () => subscription.remove();
  }, [player]);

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
