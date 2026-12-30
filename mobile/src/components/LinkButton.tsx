import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { colors, s, typography } from '@/theme';

type LinkButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function LinkButton({ label, onPress, disabled = false, style }: LinkButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      hitSlop={s(12)}
      onPress={onPress}
      style={[styles.button, disabled && styles.disabled, style]}>
      <Text maxFontSizeMultiplier={1.25} style={styles.text}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    marginBottom: s(96),
    marginTop: s(36),
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    color: colors.coral,
    fontFamily: typography.buttonFont,
    fontSize: typography.link,
  },
});
