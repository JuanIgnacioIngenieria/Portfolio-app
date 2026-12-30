import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '@/theme';

type IconProps = { size: number };

const stroke = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function BriefcaseIcon({ size }: IconProps) {
  return (
    <Svg {...stroke} height={size} stroke={colors.white} viewBox="0 0 30 30" width={size}>
      <Path
        d="M9.8 7.2V4.7a2.7 2.7 0 0 1 2.7-2.7h5a2.7 2.7 0 0 1 2.7 2.7v2.5M5.4 7.2h19.2a3.7 3.7 0 0 1 3.7 3.7v13.4a3.7 3.7 0 0 1-3.7 3.7H5.4a3.7 3.7 0 0 1-3.7-3.7V10.9a3.7 3.7 0 0 1 3.7-3.7zM1.7 15.2h7.3l2 1.9h8l2-1.9h7.3"
        strokeWidth={2.5}
      />
    </Svg>
  );
}

export function ProfileIcon({ size }: IconProps) {
  return (
    <Svg {...stroke} height={size} stroke={colors.ink} viewBox="0 0 28 28" width={size}>
      <Circle cx={14} cy={7.5} r={5.8} strokeWidth={2.5} />
      <Path
        d="M11.5 17.2h5c5.5 0 9.3 2.8 9.3 6.5 0 1.7-1 2.8-2.7 2.8H4.9c-1.7 0-2.7-1.1-2.7-2.8 0-3.7 3.8-6.5 9.3-6.5z"
        strokeWidth={2.5}
      />
    </Svg>
  );
}
