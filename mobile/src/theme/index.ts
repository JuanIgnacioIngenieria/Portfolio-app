import { Dimensions } from 'react-native';

const DESIGN_WIDTH = 390;

function scaleFactor() {
  const width = Dimensions.get('window').width;
  return Math.min(Math.max(width / DESIGN_WIDTH, 0.9), 1.15);
}

export function s(value: number) {
  return value * scaleFactor();
}

export const colors = {
  bg: '#0D0E24',
  coral: '#D64E49',
  card: '#F7F6FE',
  white: '#FFFFFF',
  field: '#EAE8F8',
  ink: '#0D0D45',
  dotOff: '#D2CFEC',
  green: '#47F878',
  greenBackground: '#1D2E36',
  ring: '#343259',
  darkDotOff: '#46436C',
  muted: '#BDBEDA',
} as const;

export const typography = {
  bodyFont: 'PoppinsMedium',
  buttonFont: 'PoppinsBold',
  titleFont: 'PoppinsExtraBold',
  onboardingTitle: s(28),
  accessTitle: s(30),
  compactTitle: s(32),
  onboardingSubtitle: s(18),
  accessSubtitle: s(15),
  compactSubtitle: s(14),
  field: s(14),
  fieldError: s(12),
  button: s(18),
  secondaryButton: s(15),
  link: s(16),
  forgotLink: s(13),
  onboardingButton: s(22),
  portfolioTitle: s(26),
  portfolioTotal: s(38),
  portfolioChange: s(15),
  connect: s(14),
  ringPercentage: s(28),
  ringAmount: s(16),
} as const;

export const radii = {
  card: s(34),
  panel: s(36),
  field: s(16),
  button: s(16),
  onboardingButton: s(24),
} as const;

export const spacing = {
  cardMargin: s(14),
  cardPadding: s(18),
  fieldGap: s(12),
  onboardingButtonMargin: s(20),
} as const;
