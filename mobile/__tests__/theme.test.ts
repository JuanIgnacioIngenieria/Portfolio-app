import { colors, s } from '@/theme';

describe('theme', () => {
  it('exports the design colors and scales values', () => {
    expect(colors.bg).toBe('#0D0E24');
    expect(colors.coral).toBe('#D64E49');
    expect(s(100)).toBeGreaterThan(0);
  });
});
