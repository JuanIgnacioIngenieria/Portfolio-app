import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomBar } from '@/components/BottomBar';
import { colors, s, typography } from '@/theme';

export default function PortfolioScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <ScrollView
        alwaysBounceVertical={false}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + s(20) }]}>
        <View style={styles.header}>
          <View style={styles.summary}>
            <Text accessibilityRole="header" maxFontSizeMultiplier={1.15} style={styles.title}>
              Mi Portfolio
            </Text>
            <Text maxFontSizeMultiplier={1.15} style={styles.total}>
              0,00 €
            </Text>
            <View style={styles.change}>
              <Text maxFontSizeMultiplier={1.15} style={styles.changeText}>
                {'0,00 %  (0,00 €)'}
              </Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            hitSlop={s(4)}
            onPress={() => router.push('/under-construction')}
            style={styles.connect}>
            <Text maxFontSizeMultiplier={1.15} style={styles.connectText}>
              Conecta
            </Text>
          </Pressable>
        </View>
        <View style={styles.ring}>
          <Text maxFontSizeMultiplier={1.15} style={styles.percentage}>
            0 %
          </Text>
          <Text maxFontSizeMultiplier={1.15} style={styles.amount}>
            0,00 €
          </Text>
        </View>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
        </View>
      </ScrollView>
      <BottomBar />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.bg,
    flex: 1,
  },
  content: {
    paddingBottom: s(24),
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: s(27),
    paddingRight: s(17),
  },
  summary: {
    flexShrink: 1,
  },
  title: {
    color: colors.white,
    fontFamily: typography.titleFont,
    fontSize: typography.portfolioTitle,
    lineHeight: s(36),
  },
  total: {
    color: colors.white,
    fontFamily: typography.bodyFont,
    fontSize: typography.portfolioTotal,
    lineHeight: s(47),
  },
  change: {
    alignSelf: 'flex-start',
    backgroundColor: colors.greenBackground,
    borderRadius: s(15),
    justifyContent: 'center',
    minHeight: s(30),
    paddingLeft: s(13),
    paddingRight: s(17),
  },
  changeText: {
    color: colors.green,
    fontFamily: typography.bodyFont,
    fontSize: typography.portfolioChange,
  },
  connect: {
    alignItems: 'center',
    backgroundColor: colors.coral,
    borderRadius: s(21),
    justifyContent: 'center',
    marginTop: s(11),
    minHeight: s(42),
    paddingHorizontal: s(24),
  },
  connectText: {
    color: colors.white,
    fontFamily: typography.buttonFont,
    fontSize: typography.connect,
  },
  ring: {
    alignItems: 'center',
    borderColor: colors.ring,
    borderRadius: s(92),
    borderWidth: s(34),
    height: s(184),
    justifyContent: 'center',
    marginLeft: s(18),
    marginTop: s(33),
    paddingTop: s(6),
    width: s(184),
  },
  percentage: {
    color: colors.white,
    fontFamily: typography.bodyFont,
    fontSize: typography.ringPercentage,
    lineHeight: s(34),
  },
  amount: {
    color: colors.muted,
    fontFamily: typography.bodyFont,
    fontSize: typography.ringAmount,
    lineHeight: s(22),
  },
  dots: {
    flexDirection: 'row',
    gap: s(10),
    justifyContent: 'center',
    marginTop: s(30),
  },
  dot: {
    backgroundColor: colors.darkDotOff,
    borderRadius: s(7),
    height: s(14),
    width: s(14),
  },
  activeDot: {
    backgroundColor: colors.coral,
  },
});
