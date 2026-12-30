import { useRouter } from 'expo-router';
import { ArrowRight, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { AccessScreen } from '@/components/AccessScreen';
import { Button } from '@/components/Button';
import { LinkButton } from '@/components/LinkButton';
import { TextField } from '@/components/TextField';
import { sendRecoveryLink } from '@/lib/auth';
import { colors, s, typography } from '@/theme';

export default function RecoverScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setIsSent(false);
    const message = await sendRecoveryLink(email);
    setIsSubmitting(false);
    setError(message);
    setIsSent(message === null);
  };

  return (
    <AccessScreen
      subtitle={'Te enviaremos un enlace para\ncrear una nueva contraseña.'}
      title="Recupera tu acceso">
      <TextField
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
        error={error ?? undefined}
        icon={Mail}
        keyboardType="email-address"
        label="Correo electrónico"
        onChangeText={(text) => {
          setEmail(text);
          setError(null);
          setIsSent(false);
        }}
        value={email}
      />
      {isSent && (
        <Text accessibilityLiveRegion="polite" maxFontSizeMultiplier={1.25} style={styles.sent}>
          Si hay una cuenta con ese correo, recibirás un enlace. Ábrelo en este iPhone.
        </Text>
      )}
      <Button
        label="Enviar enlace"
        loading={isSubmitting}
        onPress={handleSubmit}
        style={isSent ? styles.submitAfterMessage : styles.submit}
        trailingIcon={<ArrowRight color={colors.white} size={s(24)} strokeWidth={2.5} />}
      />
      <LinkButton label="Volver a iniciar sesión" onPress={() => router.dismissTo('/login')} />
    </AccessScreen>
  );
}

const styles = StyleSheet.create({
  sent: {
    color: colors.ink,
    fontFamily: typography.bodyFont,
    fontSize: typography.fieldError,
    marginTop: s(8),
    textAlign: 'center',
  },
  submit: {
    marginTop: s(33),
  },
  submitAfterMessage: {
    marginTop: s(12),
  },
});
