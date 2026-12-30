import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type TextStyle, type ViewStyle } from 'react-native';
import type { Guide, ScrewGroup } from '../data/types';
import { screwsOf } from '../data/index.ts';
import { type Theme, useTheme } from './theme';

type TxtProps = { children: ReactNode; size?: number; bold?: boolean; color?: keyof Theme; style?: TextStyle; heading?: boolean };
export function Txt({ children, size = 16, bold, color = 'ink', style, heading }: TxtProps) {
  const t = useTheme();
  return (
    <Text
      accessibilityRole={heading ? 'header' : undefined}
      style={[{ color: t[color] as string, fontSize: size, lineHeight: Math.round(size * (size > 22 ? 1.18 : 1.45)), fontWeight: bold ? '700' : '400' }, style]}>
      {children}
    </Text>
  );
}

type BtnProps = { label: string; onPress: () => void; kind?: 'main' | 'soft'; disabled?: boolean; style?: ViewStyle };
export function Btn({ label, onPress, kind = 'main', disabled, style }: BtnProps) {
  const t = useTheme();
  const main = kind === 'main';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [css.btn, { backgroundColor: main ? t.main : t.tint, opacity: disabled ? 0.4 : pressed ? 0.75 : 1 }, style]}>
      <Txt bold color={main ? 'onMain' : 'onTint'} style={{ textAlign: 'center' }}>{label}</Txt>
    </Pressable>
  );
}

export function Notice({ children }: { children: string }) {
  const t = useTheme();
  return (
    <View style={[css.notice, { backgroundColor: t.warn }]}>
      <Txt bold color="onWarn" size={15}>Attention</Txt>
      <Txt color="onWarn" size={15}>{children}</Txt>
    </View>
  );
}

/** Lettre de la case du plateau où ranger les vis. */
export function Case({ id, size = 36 }: { id: string; size?: number }) {
  const t = useTheme();
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.28, backgroundColor: t.main, alignItems: 'center', justifyContent: 'center' }}>
      <Text allowFontScaling={false} style={{ color: t.onMain, fontWeight: '700', fontSize: size * 0.52 }}>{id}</Text>
    </View>
  );
}

/** Un dp vaut 1/160 de pouce : la vis est dessinée très près de sa taille réelle. */
export const DP_PER_MM = 160 / 25.4;

export function ScrewSide({ s, scale = 1 }: { s: ScrewGroup; scale?: number }) {
  const t = useTheme();
  if (s.mm === undefined) return null;
  const len = s.mm * DP_PER_MM * scale;
  const headH = 24 * scale;
  const headW = Math.min(8 * scale, len * 0.5);
  const shaftH = 11 * scale;
  const threads = Math.floor((len - headW) / (4 * scale));
  return (
    <View
      accessible
      accessibilityLabel={`Vis de ${s.mm} millimètres`}
      style={{ flexDirection: 'row', alignItems: 'center', width: len, height: headH }}>
      <View style={{ width: headW, height: headH, backgroundColor: t.steelDark, borderTopLeftRadius: 6 * scale, borderBottomLeftRadius: 6 * scale }} />
      <View style={{ flex: 1, height: shaftH, backgroundColor: t.steel, flexDirection: 'row', justifyContent: 'space-evenly', overflow: 'hidden', borderTopRightRadius: 3 * scale, borderBottomRightRadius: 3 * scale }}>
        {Array.from({ length: threads }, (_, i) => (
          <View key={i} style={{ width: 1.2 * scale, height: shaftH, backgroundColor: t.steelDark, transform: [{ rotate: '14deg' }] }} />
        ))}
      </View>
    </View>
  );
}

/** Tête de vis vue de dessus, avec son empreinte. */
export function ScrewHead({ head, size = 44, filled }: { head: ScrewGroup['head']; size?: number; filled: boolean }) {
  const t = useTheme();
  const slot = filled ? t.card : t.steel;
  const arm = (deg: number, half = false) => (
    <View key={deg} style={{ position: 'absolute', width: size, height: size, alignItems: 'center', justifyContent: half ? 'flex-start' : 'center', transform: [{ rotate: `${deg}deg` }] }}>
      <View style={{ width: size * 0.11, height: half ? size * 0.32 : size * 0.52, marginTop: half ? size * 0.2 : 0, backgroundColor: slot, borderRadius: 2 }} />
    </View>
  );
  const arms = head === 'gamebit' ? [<View key="g" style={{ width: size * 0.42, height: size * 0.42, borderRadius: size * 0.12, transform: [{ rotate: '45deg' }], borderWidth: 3, borderColor: slot }} />] : head === 'croix' ? [arm(0), arm(90)] : head === 'fente' ? [arm(90)] : head === 'torx' ? [arm(0), arm(60), arm(120)] : [arm(0, true), arm(120, true), arm(240, true)];
  return (
    <View
      style={{
        width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center',
        backgroundColor: filled ? t.steelDark : 'transparent', borderWidth: 2, borderStyle: filled ? 'solid' : 'dashed', borderColor: filled ? t.steelDark : t.steel,
      }}>
      {arms}
    </View>
  );
}

/** Toutes les vis d'un appareil, côte à côte et à la même échelle. */
export function ScrewStrip({ g }: { g: Guide }) {
  const t = useTheme();
  const all = screwsOf(g).flatMap((s) => Array.from({ length: s.n }, () => s.mm ?? 0)).sort((a, b) => b - a);
  return (
    <View importantForAccessibility="no-hide-descendants" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 3, maxHeight: 40, overflow: 'hidden' }}>
      {all.map((v, i) => (
        <View key={i} style={{ alignItems: 'center' }}>
          <View style={{ width: 5, height: 3, backgroundColor: t.steelDark, borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
          <View style={{ width: 2.5, height: v ? 2 + v * 0.65 : 5, backgroundColor: t.steel }} />
        </View>
      ))}
    </View>
  );
}

export const css = StyleSheet.create({
  btn: { minHeight: 52, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, justifyContent: 'center' },
  notice: { borderRadius: 14, padding: 14, gap: 2 },
  page: { padding: 18, gap: 18, width: '100%', maxWidth: 680, alignSelf: 'center' },
  card: { borderRadius: 18, padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  fill: { flex: 1, minWidth: 0 },
});
