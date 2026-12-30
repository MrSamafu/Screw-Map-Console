import { useColorScheme } from 'react-native';

// Teintes reprises des coques grises et des boutons violets des consoles des années 90.
const light = {
  bg: '#E6E4EB', card: '#F8F7FA', tray: '#D3D0DC', line: '#C2BECD', ink: '#1E1A2B', soft: '#5A5469',
  main: '#4B3FA7', onMain: '#FFFFFF', tint: '#DAD5F3', onTint: '#2E2478',
  warn: '#F9D9DC', onWarn: '#7E1526', ok: '#1F6F54', steel: '#8B8799', steelDark: '#5F5B6E', dark: false,
};
const dark: typeof light = {
  bg: '#16141D', card: '#23202D', tray: '#2E2A3A', line: '#443F54', ink: '#F1EFF6', soft: '#B4AEC4',
  main: '#A79CF5', onMain: '#17122F', tint: '#38305F', onTint: '#DDD7FF',
  warn: '#4B1B25', onWarn: '#FFC9D0', ok: '#7FD3B4', steel: '#A9A5B8', steelDark: '#7C778C', dark: true,
};
export type Theme = typeof light;
export const useTheme = (): Theme => (useColorScheme() === 'dark' ? dark : light);

export const mm = (v?: number) => (v === undefined ? 'longueur inconnue' : `${String(v).replace('.', ',')} mm`);
export const nVis = (n: number) => `${n} vis`;
