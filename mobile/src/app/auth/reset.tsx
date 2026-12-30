import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowRight, LockKeyhole } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AccessScreen } from '@/components/AccessScreen';
import { Button } from '@/components/Button';
import { ErrorText } from '@/components/ErrorText';
import { TextField } from '@/components/TextField';
import { openRecoveryLink, saveNewPassword } from '@/lib/auth';
import { validateNewPassword, type NewPasswordErrors } from '@/lib/registration';
import { colors, s, spacing } from '@/theme';

export default function ResetScreen() {
  const { code } = useLocalSearchParams<{ code?: string }>();
  return code ? <RecoveryLink key={code} code={code} /> : <InvalidLink />;
}

function RecoveryLink({ code }: { code: string }) {
  const [status, setStatus] = useState<'checking' | 'valid' | 'invalid'>('checking');

  useEffect(() => {
    let isMounted = true;
    openRecoveryLink(code).then((isValid) => {
      if (isMounted) {
        setStatus(isValid ? 'valid' : 'invalid');
      }
    });
    return () => {
      isMounted = false;
    };
  }, [code]);

  if (status === 'checking') {
    return <ActivityIndicator color={colors.white} size="large" style={styles.loading} />;
  }
  return status === 'valid' ? <NewPasswordForm /> : <InvalidLink />;
}

function InvalidLink() {
  const router = useRouter();

  return (
    <AccessScreen
      subtitle={'El enlace ha caducado o ya se ha usado.\nSolicita uno nuevo.'}
      title="Enlace no válido">
      <Button label="Solicitar otro enlace" onPress={() => router.replace('/recover')} />
    </AccessScreen>
  );
}

function NewPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [errors, setErrors] = useState<NewPasswordErrors>({});
  const [formError, setFormError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    const validationErrors = validateNewPassword(password, repeatPassword);
    setErrors(validationErrors ?? {});
    setFormError(undefined);
    if (validationErrors) {
      return;
    }

    setIsSubmitting(true);
    const message = await saveNewPassword(password);
    setIsSubmitting(false);
    if (message) {
      setFormError(message);
      return;
    }
    router.dismissTo('/login');
  };

  return (
    <AccessScreen
      subtitle={'Elige una contraseña nueva\npara tu cuenta.'}
      title="Nueva contraseña">
      <View style={styles.fields}>
        <TextField
          autoCapitalize="none"
          autoComplete="new-password"
          autoCorrect={false}
          error={errors.password}
          icon={LockKeyhole}
          label="Contraseña"
          onChangeText={setPassword}
          secureTextEntry
          value={password}
        />
        <TextField
          autoCapitalize="none"
          autoComplete="new-password"
          autoCorrect={false}
          error={errors.repeatPassword}
          icon={LockKeyhole}
          label="Repetir contraseña"
          onChangeText={setRepeatPassword}
          secureTextEntry
          value={repeatPassword}
        />
      </View>
      {formError && <ErrorText style={styles.formError}>{formError}</ErrorText>}
      <Button
        label="Guardar"
        loading={isSubmitting}
        onPress={handleSubmit}
        style={styles.submit}
        trailingIcon={<ArrowRight color={colors.white} size={s(24)} strokeWidth={2.5} />}
      />
    </AccessScreen>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
  },
  fields: {
    gap: spacing.fieldGap,
  },
  formError: {
    marginTop: s(8),
    textAlign: 'center',
  },
  submit: {
    marginTop: s(33),
  },
});
