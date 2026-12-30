import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Linking, Platform, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { ScrewGroup, Step } from '../data/types';
import { unplaced } from '../illustrations/index.ts';
import { H, type Ink, type Move, type Pt, type Scene, type Shape, W } from '../illustrations/shapes.ts';
import { css, ScrewHead, Txt } from './parts';
import { useTheme } from './theme';

const INK: Record<Ink, string> = {
  white: '#F6F5F9', black: '#2B2833', dark: '#4A4656', metal: '#B9B6C4', pcb: '#3F7A5E', battery: '#3B5B8C',
  cable: '#E0A93B', hole: '#17151C', paper: '#E9DFC4', tool: '#2F9E8F', none: 'none',
};
const EDGE = '#8B8799';
const HOT = '#D9480F';
const SCREW = 26;
const FONT = Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif';

function Draw({ shapes }: { shapes: Shape[] }) {
  return shapes.map((s, i) => {
    switch (s.k) {
      case 'r': return <Rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} fill={INK[s.f]} stroke={EDGE} strokeWidth={1.2} />;
      case 'c': return <Circle key={i} cx={s.x} cy={s.y} r={s.r} fill={INK[s.f]} stroke={EDGE} strokeWidth={1.2} />;
      case 'p': return <Path key={i} d={s.d} fill={INK[s.f]} stroke={EDGE} strokeWidth={1.2} strokeLinejoin="round" />;
      case 'l': return <Path key={i} d={s.d} fill="none" stroke={INK[s.f]} strokeWidth={s.w} strokeLinecap="round" />;
      case 't': return <Label key={i} s={s} />;
    }
  });
}
function Label({ s }: { s: Extract<Shape, { k: 't' }> }) {
  const t = useTheme();
  // Un texte court est posé sur une pièce sombre, un texte long sur le fond.
  return <SvgText x={s.x} y={s.y} fontFamily={FONT} fontSize={s.s.length > 2 ? 13 : 11} fontWeight="700" textAnchor="middle" fill={s.s.length > 2 ? t.ink : '#FFFFFF'}>{s.s}</SvgText>;
}
const Board = ({ children }: { children: ReactNode }) => <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</Svg>;

function Arrow({ from, d, up, reverse }: { from: Pt; d: Pt; up?: boolean; reverse: boolean }) {
  const len = Math.hypot(d[0], d[1]) || 1;
  const [ux, uy] = [d[0] / len, d[1] / len];
  const size = Math.min(44, Math.max(26, len));
  const end: Pt = [from[0] + ux * size, from[1] + uy * size];
  const [a, b] = reverse ? [end, from] : [from, end];
  const s = reverse ? -1 : 1;
  const wing = (k: number) => `${b[0] - ux * s * 9 - uy * k * 7} ${b[1] - uy * s * 9 + ux * k * 7}`;
  const path = `M${a.join(' ')} L${b.join(' ')} M${wing(1)} L${b.join(' ')} L${wing(-1)}`;
  return (
    <>
      <Path d={path} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <Path d={path} fill="none" stroke={HOT} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {up && <Circle cx={a[0]} cy={a[1]} r={6} fill="#FFFFFF" stroke={HOT} strokeWidth={4} />}
    </>
  );
}

type Win = [number, number];
const ramp = (v: Animated.Value, [a, b]: Win, from: number, to: number) =>
  v.interpolate({ inputRange: [a, b], outputRange: [from, to], extrapolate: 'clamp' });
const turn = (v: Animated.Value, [a, b]: Win, deg: number) =>
  v.interpolate({ inputRange: [a, b], outputRange: ['0deg', `${deg}deg`], extrapolate: 'clamp' });

function Moving({ m, v, k, win }: { m: Move; v: Animated.Value; k: number; win: Win }) {
  const [ox, oy] = m.origin ?? [W / 2, H / 2];
  const [a, b] = win;
  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, {
        transformOrigin: [ox * k, oy * k, 0],
        opacity: m.fade ? ramp(v, [a + (b - a) * 0.6, b], 1, 0.12) : 1,
        transform: [
          { translateX: ramp(v, win, 0, (m.d?.[0] ?? 0) * k) }, { translateY: ramp(v, win, 0, (m.d?.[1] ?? 0) * k) },
          { rotate: turn(v, win, m.rot ?? 0) }, { scaleX: ramp(v, win, 1, m.flip ?? m.scale ?? 1) }, { scaleY: ramp(v, win, 1, m.scale ?? 1) },
        ],
      }]}>
      <Board><Draw shapes={m.parts} /></Board>
    </Animated.View>
  );
}

/** Une vis vue de dessus : elle tourne, monte et s'efface. */
function Screw({ s, v, win }: { s: ScrewGroup; v: Animated.Value; win: Win }) {
  const t = useTheme();
  const [a, b] = win;
  return (
    <Animated.View
      style={{
        opacity: ramp(v, [a + (b - a) * 0.6, b], 1, 0),
        transform: [
          { translateY: ramp(v, [a + (b - a) * 0.4, b], 0, -16) },
          { rotate: turn(v, win, -540) },
          { scale: ramp(v, win, 1, 1.3) },
        ],
      }}>
      <View style={{ borderRadius: SCREW, backgroundColor: t.card }}><ScrewHead head={s.head} size={SCREW} filled /></View>
    </Animated.View>
  );
}

const Tag = ({ id }: { id: string }) => (
  <View style={{ position: 'absolute', right: -9, top: -9, width: 18, height: 18, borderRadius: 9, backgroundColor: HOT, alignItems: 'center', justifyContent: 'center' }}>
    <Txt size={11} bold style={{ color: '#FFFFFF', lineHeight: 14 }}>{id}</Txt>
  </View>
);

type Props = { scene: Scene; step: Step; reverse: boolean };

/** Schéma animé d'une étape. Au remontage, il se joue à l'envers. */
export function StepScene({ scene, step, reverse }: Props) {
  const t = useTheme();
  const [w, setW] = useState(0);
  const [playing, setPlaying] = useState(true);
  const v = useMemo(() => new Animated.Value(reverse ? 1 : 0), [scene, reverse]);
  const k = w / W;
  const lost = unplaced(scene, step);
  const many = lost.reduce((n, x) => n + x.n, 0) > 1;
  const moves = scene.moves ?? [];
  const groups = step.screws ?? [];
  const total = groups.reduce((n, s) => n + s.n, 0);
  const moveBefore = moves.length > 0 && moves.every((m) => m.t && m.t[1] <= 0.4);

  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled().then((on) => { if (alive && on) setPlaying(false); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const [from, to] = reverse ? [1, 0] : [0, 1];
    v.setValue(from);
    const native = Platform.OS !== 'web';
    const loop = Animated.loop(Animated.sequence([
      Animated.delay(700),
      Animated.timing(v, { toValue: to, duration: 2800 + Math.min(total, 8) * 250, easing: Easing.linear, useNativeDriver: native }),
      Animated.delay(1100),
      Animated.timing(v, { toValue: from, duration: 0, useNativeDriver: native }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [playing, reverse, total, v]);

  // Les vis sortent l'une après l'autre, avant ou après les pièces selon la scène.
  const [s0, s1]: Win = scene.screwsAt ?? (moves.length === 0 ? [0, 1] : moveBefore ? [0.42, 1] : [0, 0.55]);
  let order = 0;
  const nextWin = (): Win => {
    const slot = (s1 - s0) / Math.max(total, 1);
    const a = s0 + slot * order++;
    return [a, Math.min(s1, a + Math.max(slot, 0.18))];
  };
  const moveWin = (m: Move): Win => m.t ?? (total ? [0.58, 0.98] : [0.1, 0.9]);

  return (
    <View style={[css.card, { backgroundColor: t.card, padding: 12, gap: 10 }]}>
      <View
        accessible accessibilityRole="image"
        accessibilityLabel={`Schéma animé. ${scene.view} ${reverse ? step.back : step.text}`}
        onLayout={(e) => setW(e.nativeEvent.layout.width)}
        style={{ width: '100%', aspectRatio: W / H, borderRadius: 12, overflow: 'hidden', backgroundColor: t.tray }}>
        {w > 0 && (
          <>
            <Board><Draw shapes={scene.base} /></Board>
            {moves.map((m, i) => <Moving key={i} m={m} v={v} k={k} win={moveWin(m)} />)}
            {groups.flatMap((s) => (scene.screws?.[s.id] ?? []).map(([x, y], i) => {
              const win = scene.alternate ? ([0, 1] as Win) : nextWin();
              return (
                <View key={`${s.id}${i}`} pointerEvents="none" style={{ position: 'absolute', left: x * k - SCREW / 2, top: y * k - SCREW / 2, width: SCREW, height: SCREW, borderRadius: SCREW / 2, borderWidth: 2, borderStyle: 'dashed', borderColor: HOT }}>
                  <View style={{ margin: -2 }}>
                    {scene.alternate ? <Alternate s={s} v={v} i={i} /> : <Screw s={s} v={v} win={win} />}
                  </View>
                  <Tag id={s.id} />
                </View>
              );
            }))}
            <View pointerEvents="none" style={StyleSheet.absoluteFill}>
              <Board>
                {scene.rings?.map(([x, y]) => <Circle key={`${x},${y}`} cx={x} cy={y} r={12} fill="none" stroke={HOT} strokeWidth={3} strokeDasharray="5 4" />)}
                {moves.map((m, i) => m.arrow && m.d && <Arrow key={i} from={m.arrow} d={m.d} up={m.up} reverse={reverse} />)}
              </Board>
            </View>
          </>
        )}
      </View>
      {lost.length > 0 && (
        <View style={{ borderRadius: 12, borderWidth: 2, borderStyle: 'dashed', borderColor: t.steel, padding: 10, gap: 10 }}>
          <Txt size={14} bold>{scene.generic ? 'Vis de cette étape' : many ? 'Place de ces vis non précisée' : 'Place de cette vis non précisée'}</Txt>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
            {lost.flatMap(({ s, n }) => Array.from({ length: n }, (_, i) => (
              <View key={`${s.id}${i}`} style={{ width: SCREW, height: SCREW }}><Screw s={s} v={v} win={nextWin()} /><Tag id={s.id} /></View>
            )))}
          </View>
          {scene.generic
            ? lost.map(({ s }) => <Txt key={s.id} size={14} color="soft">{`${s.id} : ${s.where}`}</Txt>)
            : <Txt size={14} color="soft">{`Le texte de la source ne dit pas où ${many ? 'elles se trouvent. Repère-les sur l’appareil et marque-les' : 'elle se trouve. Repère-la sur l’appareil et marque-la'} sur ta photo.`}</Txt>}
        </View>
      )}
      <View style={[css.row, { alignItems: 'flex-start' }]}>
        <Txt size={14} color="soft" style={css.fill}>{`${scene.view} ${scene.generic ? 'Ce dessin ne montre pas ton appareil.' : 'Schéma simplifié : formes et emplacements approximatifs.'}${moves.some((m) => m.up) ? (reverse ? ' Flèche avec un rond : repose la pièce.' : ' Flèche avec un rond : soulève la pièce vers toi.') : ''}`}</Txt>
        <Pressable accessibilityRole="button" onPress={() => setPlaying((x) => !x)} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 6 }}>
          <Txt size={15} bold color="main">{playing ? 'Pause' : 'Animer'}</Txt>
        </Pressable>
      </View>
      {scene.photos && (
        <Pressable accessibilityRole="link" onPress={() => Linking.openURL(scene.photos!)} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Txt size={15} color="main" style={{ textDecorationLine: 'underline' }}>Voir les vraies photos sur iFixit (en anglais)</Txt>
        </Pressable>
      )}
    </View>
  );
}

/** Deux vis desserrées d'un demi-tour chacune, à tour de rôle. */
function Alternate({ s, v, i }: { s: ScrewGroup; v: Animated.Value; i: number }) {
  const t = useTheme();
  const off = (i % 2) * 0.125;
  const input = [0, 1, 2, 3].flatMap((n) => [n * 0.25 + off, n * 0.25 + off + 0.12]);
  const output = [0, 1, 2, 3].flatMap((n) => [`${-180 * n}deg`, `${-180 * (n + 1)}deg`]);
  return (
    <Animated.View style={{ transform: [{ rotate: v.interpolate({ inputRange: input, outputRange: output, extrapolate: 'clamp' }) }] }}>
      <View style={{ borderRadius: SCREW, backgroundColor: t.card }}><ScrewHead head={s.head} size={SCREW} filled /></View>
    </Animated.View>
  );
}
