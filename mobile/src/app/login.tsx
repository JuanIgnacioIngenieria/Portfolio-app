import { useRouter } from 'expo-router';
import { ArrowRight, LockKeyhole, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AccessScreen } from '@/components/AccessScreen';
import { Button } from '@/components/Button';
import { ErrorText } from '@/components/ErrorText';
import { GoogleLogo } from '@/components/GoogleLogo';
import { TextField } from '@/components/TextField';
import { signIn } from '@/lib/auth';
import { colors, s, spacing, typography } from '@/theme';

export default function LoginScreen() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setError(undefined);
    setIsSubmitting(true);
    const result = await signIn(identifier, password);
    setIsSubmitting(false);

    if (result.status === 'error') {
      setError(result.message);
    } else if (result.status === 'unverified') {
      router.push({ pathname: '/verify', params: { email: result.email } });
    } else {
      router.replace('/portfolio');
    }
  };

  return (
    <AccessScreen
      subtitle={'Accede a tu portfolio y gestiona\ntus inversiones.'}
      title="Inicia sesión">
      <View style={styles.fields}>
        <TextField
          autoCapitalize="none"
          autoComplete="username"
          autoCorrect={false}
          icon={Mail}
          keyboardType="email-address"
          label="Correo, usuario o teléfono"
          onChangeText={setIdentifier}
          value={identifier}
        />
        <TextField
          autoCapitalize="none"
          autoComplete="current-password"
          autoCorrect={false}
          icon={LockKeyhole}
          label="Contraseña"
          onChangeText={setPassword}
          secureTextEntry
          value={password}
        />
      </View>
      <Pressable
        accessibilityRole="link"
        hitSlop={{ bottom: s(9), left: s(12), top: s(10) }}
        onPress={() => router.push('/recover')}
        style={styles.forgot}>
        <Text maxFontSizeMultiplier={1.25} style={styles.forgotText}>
          ¿Olvidaste tu contraseña?
        </Text>
      </Pressable>
      {error && <ErrorText style={styles.error}>{error}</ErrorText>}
      <Button
        label="Iniciar sesión"
        loading={isSubmitting}
        onPress={handleSubmit}
        trailingIcon={<ArrowRight color={colors.white} size={s(24)} strokeWidth={2.5} />}
      />
      <View style={styles.separator}>
        <View style={styles.line} />
        <Text maxFontSizeMultiplier={1.25} style={styles.separatorText}>
          o
        </Text>
        <View style={styles.line} />
      </View>
      <View style={styles.actions}>
        <Button
          label="Regístrate"
          onPress={() => router.push('/register')}
          style={styles.action}
          variant="accent"
        />
        <Button
          disabled
          icon={<GoogleLogo size={s(28)} />}
          label={'Continuar\ncon Google'}
          style={styles.action}
          variant="secondary"
        />
      </View>
    </AccessScreen>
  );
}

const styles = StyleSheet.create({
  fields: {
    gap: spacing.fieldGap,
  },
  forgot: {
    alignSelf: 'flex-end',
    justifyContent: 'center',
    minHeight: s(25),
  },
  forgotText: {
    color: colors.coral,
    fontFamily: typography.bodyFont,
    fontSize: typography.forgotLink,
  },
  error: {
    marginBottom: s(8),
    textAlign: 'center',
  },
  separator: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: s(14),
    height: s(49),
  },
  line: {
    backgroundColor: colors.field,
    flex: 1,
    height: s(1.5),
  },
  separatorText: {
    color: colors.ink,
    fontFamily: typography.buttonFont,
    fontSize: typography.button,
  },
  actions: {
    flexDirection: 'row',
    gap: s(12),
  },
  action: {
    flex: 1,
    minHeight: s(60),
  },
});
