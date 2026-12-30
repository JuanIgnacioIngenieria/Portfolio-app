import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { Button } from '@/components/Button';
import { GoogleLogo } from '@/components/GoogleLogo';
import { continueWithGoogle } from '@/lib/auth';
import { s } from '@/theme';

type GoogleButtonProps = {
  disabled: boolean;
  intent: 'login' | 'register';
  /** Receives undefined when a new attempt starts. */
  onError: (message: string | undefined) => void;
};

export function GoogleButton({ disabled, intent, onError }: GoogleButtonProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePress = async () => {
    onError(undefined);
    setIsSubmitting(true);
    const result = await continueWithGoogle(intent);
    setIsSubmitting(false);

    if (result.status === 'error') {
      onError(result.message);
    } else if (result.status === 'signed_in') {
      router.replace('/portfolio');
    }
  };

  return (
    <Button
      disabled={disabled}
      icon={<GoogleLogo size={s(28)} />}
      label={'Continuar\ncon Google'}
      loading={isSubmitting}
      onPress={handlePress}
      style={styles.button}
      variant="secondary"
    />
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    minHeight: s(60),
  },
});
