import { StyleSheet, Text, type StyleProp, type TextStyle } from 'react-native';

import { colors, typography } from '@/theme';

type ErrorTextProps = {
  children: string;
  style?: StyleProp<TextStyle>;
};

export function ErrorText({ children, style }: ErrorTextProps) {
  return (
    <Text
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
      maxFontSizeMultiplier={1.25}
      style={[styles.text, style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: colors.coral,
    fontFamily: typography.bodyFont,
    fontSize: typography.fieldError,
  },
});
