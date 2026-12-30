import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowRight, Mail } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { AccessScreen } from '@/components/AccessScreen';
import { Button } from '@/components/Button';
import { LinkButton } from '@/components/LinkButton';
import { TextField } from '@/components/TextField';
import { resendEmailCode, verifyEmailCode } from '@/lib/auth';
import { colors, s, typography } from '@/theme';

const CODE_LENGTH = 6;
const RESEND_WAIT_SECONDS = 60;

export default function VerifyScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_WAIT_SECONDS);

  useEffect(() => {
    if (secondsLeft === 0) {
      return;
    }
    const timeout = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timeout);
  }, [secondsLeft]);

  const handleVerify = async () => {
    if (code.length !== CODE_LENGTH) {
      setError('Introduce los 6 dígitos del código.');
      return;
    }
    setIsBusy(true);
    setError(null);
    const message = await verifyEmailCode(email, code);
    setIsBusy(false);
    if (message) {
      setError(message);
      return;
    }
    router.dismissAll();
    router.replace('/portfolio');
  };

  const handleResend = async () => {
    setIsBusy(true);
    setError(null);
    const message = await resendEmailCode(email);
    setIsBusy(false);
    setError(message);
    if (!message) {
      setSecondsLeft(RESEND_WAIT_SECONDS);
    }
  };

  return (
    <AccessScreen
      subtitle={'Introduce el código de 6 dígitos\nque te hemos enviado.'}
      title="Verifica tu correo">
      <TextField
        autoComplete="one-time-code"
        error={error ?? undefined}
        icon={Mail}
        keyboardType="number-pad"
        label="Código"
        maxLength={CODE_LENGTH}
        onChangeText={(text) => {
          setCode(text.replace(/\D/g, ''));
          setError(null);
        }}
        value={code}
      />
      <Button
        label="Verificar"
        loading={isBusy}
        onPress={handleVerify}
        style={styles.verify}
        trailingIcon={<ArrowRight color={colors.white} size={s(24)} strokeWidth={2.5} />}
      />
      <LinkButton
        disabled={secondsLeft > 0 || isBusy}
        label={secondsLeft > 0 ? `Reenviar código (${secondsLeft} s)` : 'Reenviar código'}
        onPress={handleResend}
        style={styles.resend}
      />
      <Pressable
        accessibilityRole="link"
        hitSlop={s(8)}
        onPress={() => router.dismissTo('/login')}
        style={styles.help}>
        <Text maxFontSizeMultiplier={1.25} style={styles.helpText}>
          {'¿No te llega el código?\nSi ya tienes cuenta, '}
          <Text style={styles.helpLink}>inicia sesión</Text>.
        </Text>
      </Pressable>
    </AccessScreen>
  );
}

const styles = StyleSheet.create({
  verify: {
    marginTop: s(33),
  },
  resend: {
    marginBottom: s(28),
  },
  help: {
    alignSelf: 'center',
    marginBottom: s(28),
  },
  helpText: {
    color: colors.ink,
    fontFamily: typography.bodyFont,
    fontSize: typography.forgotLink,
    textAlign: 'center',
  },
  helpLink: {
    color: colors.coral,
  },
});
