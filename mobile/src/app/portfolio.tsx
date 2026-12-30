import { StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '@/theme';

export default function PortfolioPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Text maxFontSizeMultiplier={1.25} style={styles.title}>
        Mi Portfolio
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.bg,
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: colors.card,
    fontFamily: typography.titleFont,
    fontSize: typography.accessTitle,
  },
});
