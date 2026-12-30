import { StyleSheet, Text, View } from 'react-native';

import { colors, s, typography } from '@/theme';

export default function LoginPlaceholderScreen() {
  return (
    <View style={styles.container}>
      <Text maxFontSizeMultiplier={1.25} style={styles.title}>
        Inicio de sesión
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
    padding: s(24),
  },
  title: {
    color: colors.card,
    fontSize: typography.accessTitle,
    fontFamily: typography.titleFont,
  },
});
