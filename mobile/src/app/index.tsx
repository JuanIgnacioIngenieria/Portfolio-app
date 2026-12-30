import { useRef } from 'react';
import { useRouter } from 'expo-router';
import {
  FlatList,
  StyleSheet,
  useWindowDimensions,
  View,
  type ListRenderItemInfo,
} from 'react-native';

import { OnboardingSlide } from '@/components/OnboardingSlide';
import { onboardingSlides } from '@/lib/onboarding';

export default function OnboardingScreen() {
  const router = useRouter();
  const { height, width } = useWindowDimensions();
  const listRef = useRef<FlatList<(typeof onboardingSlides)[number]>>(null);

  const renderSlide = ({ item, index }: ListRenderItemInfo<(typeof onboardingSlides)[number]>) => (
    <View style={{ height, width }}>
      <OnboardingSlide
        {...item}
        page={index + 1}
        onPress={() => {
          if (index < onboardingSlides.length - 1) {
            listRef.current?.scrollToIndex({ index: index + 1, animated: true });
          } else {
            router.replace('/login');
          }
        }}
      />
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        ref={listRef}
        data={onboardingSlides}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        horizontal
        keyExtractor={(_, index) => `onboarding-${index}`}
        pagingEnabled
        renderItem={renderSlide}
        showsHorizontalScrollIndicator={false}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
});
