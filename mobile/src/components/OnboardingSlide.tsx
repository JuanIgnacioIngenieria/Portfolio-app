import { ChevronRight } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, s, spacing, typography } from '@/theme';

type OnboardingSlideProps = {
  title: string;
  subtitle: string;
  page: number;
  buttonLabel: string;
  onPress: () => void;
};

export function OnboardingSlide({
  title,
  subtitle,
  page,
  buttonLabel,
  onPress,
}: OnboardingSlideProps) {
  // The mock tightens the spacing when the title takes two lines.
  const hasTwoLineTitle = title.includes('\n');

  return (
    <View style={styles.screen}>
      <View style={styles.panel}>
        <View style={[styles.copy, hasTwoLineTitle && styles.copyTight]}>
          <Text maxFontSizeMultiplier={1.25} style={styles.title}>
            {title}
          </Text>
          <Text maxFontSizeMultiplier={1.25} style={styles.subtitle}>
            {subtitle}
          </Text>
        </View>

        <View accessible accessibilityLabel={`Página ${page} de 3`} style={styles.dots}>
          {[1, 2, 3].map((dot) => (
            <View key={dot} style={[styles.dot, dot === page && styles.activeDot]} />
          ))}
        </View>

        <Pressable accessibilityRole="button" onPress={onPress} style={styles.button}>
          <Text maxFontSizeMultiplier={1.25} style={styles.buttonText}>
            {buttonLabel}
          </Text>
          <View style={styles.chevron}>
            <ChevronRight color={colors.white} size={s(34)} strokeWidth={2.5} />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  panel: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radii.panel,
    borderTopRightRadius: radii.panel,
    paddingBottom: s(27),
  },
  // minHeight keeps dots and button fixed across slides; larger text makes the panel grow.
  copy: {
    gap: s(10),
    minHeight: s(166),
    paddingBottom: s(12),
    paddingHorizontal: s(8),
    paddingTop: s(33),
  },
  copyTight: {
    gap: 0,
    paddingTop: s(26),
  },
  title: {
    color: colors.ink,
    fontFamily: typography.titleFont,
    fontSize: typography.onboardingTitle,
    lineHeight: s(34),
    textAlign: 'center',
  },
  subtitle: {
    color: colors.ink,
    fontFamily: typography.bodyFont,
    fontSize: typography.onboardingSubtitle,
    lineHeight: s(28),
    textAlign: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: s(12),
    justifyContent: 'center',
  },
  dot: {
    backgroundColor: colors.dotOff,
    borderRadius: s(7),
    height: s(14),
    width: s(14),
  },
  activeDot: {
    backgroundColor: colors.coral,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.coral,
    borderRadius: radii.onboardingButton,
    height: s(60),
    justifyContent: 'center',
    marginHorizontal: spacing.onboardingButtonMargin,
    marginTop: s(19),
  },
  buttonText: {
    color: colors.white,
    fontFamily: typography.buttonFont,
    fontSize: typography.onboardingButton,
  },
  chevron: {
    bottom: 0,
    justifyContent: 'center',
    position: 'absolute',
    right: s(15),
    top: 0,
  },
});
