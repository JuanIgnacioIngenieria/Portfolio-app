import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, radii, s, spacing, typography } from '@/theme';

type AccessScreenProps = {
  title: string;
  subtitle: string;
  compact?: boolean;
  children: ReactNode;
};

export function AccessScreen({ title, subtitle, compact = false, children }: AccessScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={[styles.card, compact && styles.compactCard]}>
          <Text
            accessibilityRole="header"
            adjustsFontSizeToFit
            maxFontSizeMultiplier={1.25}
            numberOfLines={1}
            style={[styles.title, compact && styles.compactTitle]}>
            {title}
          </Text>
          <Text maxFontSizeMultiplier={1.25} style={[styles.subtitle, compact && styles.compactSubtitle]}>
            {subtitle}
          </Text>
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.cardMargin,
    paddingVertical: s(16),
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.card,
    paddingBottom: s(26),
    paddingHorizontal: spacing.cardPadding,
    paddingTop: s(27),
  },
  compactCard: {
    paddingBottom: s(12),
    paddingTop: s(20),
  },
  title: {
    color: colors.ink,
    fontFamily: typography.titleFont,
    fontSize: typography.accessTitle,
    lineHeight: s(40),
    textAlign: 'center',
  },
  compactTitle: {
    fontSize: typography.compactTitle,
  },
  subtitle: {
    color: colors.ink,
    fontFamily: typography.bodyFont,
    fontSize: typography.accessSubtitle,
    lineHeight: s(23),
    marginBottom: s(19),
    marginTop: s(4),
    textAlign: 'center',
  },
  compactSubtitle: {
    fontSize: typography.compactSubtitle,
    lineHeight: s(21),
    marginBottom: s(12),
  },
});
