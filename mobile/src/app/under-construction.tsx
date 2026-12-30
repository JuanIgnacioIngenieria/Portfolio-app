import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { ErrorText } from '@/components/ErrorText';
import { signOut } from '@/lib/auth';
import { colors, s, spacing, typography } from '@/theme';

export default function UnderConstructionScreen() {
  const router = useRouter();
  const { section } = useLocalSearchParams<{ section?: string }>();

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" maxFontSizeMultiplier={1.25} style={styles.title}>
        En construcción
      </Text>
      <Button label="Volver" onPress={() => router.dismissTo('/portfolio')} />
      {__DEV__ && section === 'profile' && <SignOutButton />}
    </View>
  );
}

function SignOutButton() {
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePress = async () => {
    setIsSubmitting(true);
    const message = await signOut();
    setIsSubmitting(false);
    setError(message);
  };

  return (
    <>
      <Button
        label="Cerrar sesión"
        loading={isSubmitting}
        onPress={handlePress}
        variant="secondary"
      />
      {error && <ErrorText style={styles.error}>{error}</ErrorText>}
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.bg,
    flex: 1,
    gap: s(16),
    justifyContent: 'center',
    paddingHorizontal: spacing.onboardingButtonMargin,
  },
  title: {
    color: colors.white,
    fontFamily: typography.titleFont,
    fontSize: typography.accessTitle,
    marginBottom: s(16),
    textAlign: 'center',
  },
  error: {
    textAlign: 'center',
  },
});
