import { useRouter } from 'expo-router';
import { AtSign, CalendarDays, LockKeyhole, Mail, User } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AccessScreen } from '@/components/AccessScreen';
import { Button } from '@/components/Button';
import { ErrorText } from '@/components/ErrorText';
import { GoogleLogo } from '@/components/GoogleLogo';
import { TextField } from '@/components/TextField';
import { registerAccount } from '@/lib/auth';
import {
  emptyRegistration,
  validateRegistration,
  type RegistrationErrors,
  type RegistrationValues,
} from '@/lib/registration';
import { s } from '@/theme';

export default function RegisterScreen() {
  const router = useRouter();
  const [values, setValues] = useState(emptyRegistration);
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [formError, setFormError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fieldProps = (field: keyof RegistrationValues) => ({
    compact: true,
    error: errors[field],
    onChangeText: (text: string) => {
      setValues((current) => ({ ...current, [field]: text }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    },
    value: values[field],
  });

  const handleSubmit = async () => {
    setFormError(undefined);
    const result = validateRegistration(values);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setIsSubmitting(true);
    const failure = await registerAccount(result.data);
    setIsSubmitting(false);
    if (failure) {
      setErrors(failure.fields ?? {});
      setFormError(failure.form);
      return;
    }
    router.push({ pathname: '/verify', params: { email: result.data.email } });
  };

  return (
    <AccessScreen
      compact
      subtitle={'Crea tu cuenta y empieza a controlar\ntus inversiones.'}
      title="Regístrate">
      <View style={styles.fields}>
        <TextField
          {...fieldProps('fullName')}
          autoCapitalize="words"
          autoComplete="name"
          autoCorrect={false}
          icon={User}
          label="Nombre completo"
        />
        <TextField
          {...fieldProps('username')}
          autoCapitalize="none"
          autoComplete="username-new"
          autoCorrect={false}
          icon={AtSign}
          label="Nombre de usuario"
        />
        <TextField
          {...fieldProps('email')}
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          icon={Mail}
          keyboardType="email-address"
          label="Correo electrónico"
        />
        <TextField
          {...fieldProps('password')}
          autoCapitalize="none"
          autoComplete="new-password"
          autoCorrect={false}
          icon={LockKeyhole}
          label="Contraseña"
          secureTextEntry
        />
        <TextField
          {...fieldProps('repeatPassword')}
          autoCapitalize="none"
          autoComplete="new-password"
          autoCorrect={false}
          icon={LockKeyhole}
          label="Repetir contraseña"
          secureTextEntry
        />
        <TextField
          {...fieldProps('age')}
          icon={CalendarDays}
          keyboardType="number-pad"
          label="Edad"
          maxLength={3}
        />
      </View>

      {formError && <ErrorText style={styles.formError}>{formError}</ErrorText>}
      <View style={styles.actions}>
        <Button
          label="Crear cuenta"
          loading={isSubmitting}
          onPress={handleSubmit}
          style={styles.action}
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
    gap: s(8),
  },
  formError: {
    marginTop: s(8),
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: s(6),
    marginTop: s(31),
  },
  action: {
    flex: 1,
    minHeight: s(60),
  },
});
