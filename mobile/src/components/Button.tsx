import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, radii, s, typography } from '@/theme';

type ButtonProps = Pick<PressableProps, 'disabled' | 'onPress'> & {
  label: string;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'accent';
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  icon,
  trailingIcon,
  loading = false,
  disabled,
  variant = 'primary',
  style,
  ...pressableProps
}: ButtonProps) {
  const textStyle = textStyles[variant];

  return (
    <Pressable
      {...pressableProps}
      accessibilityLabel={label.replace('\n', ' ')}
      accessibilityRole="button"
      accessibilityState={{ busy: loading, disabled: loading || Boolean(disabled) }}
      disabled={loading || disabled}
      style={[styles.button, styles[variant], style]}>
      {loading ? (
        <ActivityIndicator color={textStyle.color} />
      ) : (
        <>
          {icon}
          <Text maxFontSizeMultiplier={1.15} style={textStyle}>
            {label}
          </Text>
          {trailingIcon}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: radii.button,
    flexDirection: 'row',
    gap: s(12),
    justifyContent: 'center',
    minHeight: s(50),
  },
  primary: {
    backgroundColor: colors.coral,
  },
  secondary: {
    backgroundColor: colors.field,
  },
  accent: {
    backgroundColor: colors.field,
  },
});

const textStyles = StyleSheet.create({
  primary: {
    color: colors.white,
    fontFamily: typography.buttonFont,
    fontSize: typography.button,
  },
  accent: {
    color: colors.coral,
    fontFamily: typography.buttonFont,
    fontSize: typography.button,
  },
  secondary: {
    color: colors.ink,
    fontFamily: typography.buttonFont,
    fontSize: typography.secondaryButton,
    lineHeight: s(21),
  },
});
