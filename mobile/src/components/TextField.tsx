import { Eye, EyeOff, type LucideIcon } from 'lucide-react-native';
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { ErrorText } from '@/components/ErrorText';
import { colors, radii, s, typography } from '@/theme';

type TextFieldProps = Omit<TextInputProps, 'placeholder' | 'style'> & {
  label: string;
  icon: LucideIcon;
  error?: string;
  compact?: boolean;
};

export function TextField({
  label,
  icon: Icon,
  error,
  compact = false,
  secureTextEntry = false,
  ...inputProps
}: TextFieldProps) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [isHidden, setIsHidden] = useState(secureTextEntry);
  const EyeIcon = isHidden ? Eye : EyeOff;

  return (
    <View>
      <Pressable
        accessible={false}
        hitSlop={s(4)}
        onPress={() => inputRef.current?.focus()}
        style={[styles.field, compact && styles.compact]}>
        <Icon color={colors.ink} size={s(24)} strokeWidth={2.2} />
        <TextInput
          {...inputProps}
          ref={inputRef}
          accessibilityLabel={label}
          maxFontSizeMultiplier={1.25}
          placeholder={label}
          placeholderTextColor={colors.ink}
          secureTextEntry={isHidden}
          style={styles.input}
        />
        {secureTextEntry && (
          <Pressable
            accessibilityLabel={isHidden ? 'Mostrar contraseña' : 'Ocultar contraseña'}
            accessibilityRole="button"
            hitSlop={s(10)}
            onPress={() => setIsHidden((hidden) => !hidden)}>
            <EyeIcon color={colors.ink} size={s(25)} strokeWidth={1.8} />
          </Pressable>
        )}
      </Pressable>
      {error && <ErrorText style={styles.error}>{error}</ErrorText>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    alignItems: 'center',
    backgroundColor: colors.field,
    borderRadius: radii.field,
    flexDirection: 'row',
    minHeight: s(50),
    paddingLeft: s(19),
    paddingRight: s(18),
  },
  compact: {
    minHeight: s(38),
  },
  input: {
    color: colors.ink,
    flex: 1,
    fontFamily: typography.bodyFont,
    fontSize: typography.field,
    marginLeft: s(19),
    paddingVertical: 0,
  },
  error: {
    marginLeft: s(19),
    marginTop: s(2),
  },
});
