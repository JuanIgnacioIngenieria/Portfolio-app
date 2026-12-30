import { useRouter } from 'expo-router';
import { TrendingUp } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BriefcaseIcon, ProfileIcon } from '@/components/PortfolioIcons';
import { colors, s } from '@/theme';

export function BottomBar() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View
      accessibilityRole="tablist"
      style={[styles.bar, { marginBottom: Math.max(insets.bottom, s(16)) }]}>
      <Pressable
        accessibilityLabel="Tendencias"
        accessibilityRole="tab"
        onPress={() => router.push('/under-construction')}
        style={styles.tab}>
        <TrendingUp color={colors.ink} size={s(38)} strokeWidth={1.9} />
      </Pressable>
      <View
        accessible
        accessibilityLabel="Portfolio"
        accessibilityRole="tab"
        accessibilityState={{ selected: true }}
        style={styles.tab}>
        <View style={styles.active}>
          <BriefcaseIcon size={s(30)} />
        </View>
      </View>
      <Pressable
        accessibilityLabel="Perfil"
        accessibilityRole="tab"
        onPress={() =>
          router.push({ pathname: '/under-construction', params: { section: 'profile' } })
        }
        style={styles.tab}>
        <ProfileIcon size={s(28)} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.white,
    borderRadius: s(28),
    flexDirection: 'row',
    height: s(55),
    marginHorizontal: s(31),
  },
  tab: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  active: {
    alignItems: 'center',
    backgroundColor: colors.coral,
    borderRadius: s(22),
    height: s(44),
    justifyContent: 'center',
    width: s(82),
  },
});
