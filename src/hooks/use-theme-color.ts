import { useColorScheme as useColorSchemeRN } from 'react-native';

const palette = {
  light: { text: '#0B0D12', background: '#FFFFFF', tint: '#38BDF8' },
  dark:  { text: '#E6ECF4', background: '#0B0D12', tint: '#38BDF8' },
};

type ColorName = keyof typeof palette.light;

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: ColorName = 'text'
) {
  const scheme = useColorSchemeRN() ?? 'dark';
  const override = props[scheme as 'light'|'dark'];
  return override ?? palette[scheme as 'light'|'dark'][colorName];
}
export default useThemeColor;