import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Image, Linking, Platform, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import type { ScrewGroup, Step } from '../data/types';
import { images } from '../illustrations/images.gen';
import { unplaced } from '../illustrations/index.ts';
import { H, type Move, type Pt, type Scene, W } from '../illustrations/types.ts';
import { css, Txt } from './parts';
import { useTheme } from './theme';

const HOT = '#D9480F';
/** Plan de travail clair dans les deux thèmes : beaucoup d'appareils sont noirs. */
const TABLE = '#D5D2DE';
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

const Pic = ({ name }: { name: string }) => <Image source={images[name]} resizeMode="stretch" fadeDuration={0} style={{ width: '100%', height: '100%' }} />;

function Moving({ m, v, k, win }: { m: Move; v: Animated.Value; k: number; win: Win }) {
  const [a, b] = win;
  const mid = (a + b) / 2;
  const [ox, oy] = m.origin ?? [W / 2, H / 2];
  const [fx, fy] = m.from ?? [0, 0];
  const [dx, dy] = m.d ?? [0, 0];
  const origin = { transformOrigin: [ox * k, oy * k, 0] };
  const fade = m.fade ? ramp(v, [a + (b - a) * 0.65, b], 1, 0.1) : 1;
  const path = [{ translateX: ramp(v, win, fx * k, dx * k) }, { translateY: ramp(v, win, fy * k, dy * k) }];
  // L'ombre reste sur le plan de travail quand la pièce monte, et la suit quand elle glisse.
  const q = m.up ? 0.12 : 1;
  const flat = !!m.flip || (!m.d && !m.from && !m.rot);
  return (
    <>
      {m.shadow && !flat && (
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, origin, {
            opacity: m.from ? 0.3 : v.interpolate({ inputRange: [a, a + (b - a) * 0.3, a + (b - a) * 0.65, b], outputRange: [0, 0.4, 0.34, m.fade ? 0.04 : 0.34], extrapolate: 'clamp' }),
            transform: [
              { translateX: ramp(v, win, (fx + 2) * k, (dx * q + (m.up ? 7 : 3)) * k) }, { translateY: ramp(v, win, (fy + 3) * k, (dy * q + (m.up ? 9 : 4)) * k) },
              { rotate: turn(v, win, m.rot ?? 0) },
            ],
          }]}>
          <Pic name={m.shadow} />
        </Animated.View>
      )}
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, origin, {
          opacity: m.back ? v.interpolate({ inputRange: [mid, mid + 0.001], outputRange: [1, 0], extrapolate: 'clamp' }) : fade,
          transform: [...path, { rotate: turn(v, win, m.rot ?? 0) }, { scaleX: ramp(v, win, 1, m.flip ?? 1) }],
        }]}>
        <Pic name={m.img} />
      </Animated.View>
      {m.back && (
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, origin, {
            opacity: v.interpolate({ inputRange: [mid, mid + 0.001], outputRange: [0, 1], extrapolate: 'clamp' }),
            transform: [{ scaleX: ramp(v, win, -1, 1) }],
          }]}>
          <Pic name={m.back} />
        </Animated.View>
      )}
    </>
  );
}

/** Cadre d'une vis, en unités du schéma. Sa tête est centrée en (12, 14) dans une bande de 8 images. */
const FRAME = { w: 24, h: 44, x: 12, y: 14, n: 8 };
const PERIOD: Record<ScrewGroup['head'], number> = { croix: 90, tri: 120, torx: 60, fente: 180, gamebit: 60 };

/** Une vis filetée : elle tourne, sort de son trou, puis s'efface. « spin » donne les crans de rotation. */
function Bolt({ name, k, spin, rise, opacity }: { name: string; k: number; spin: Animated.AnimatedInterpolation<number>; rise?: Animated.AnimatedInterpolation<number>; opacity?: Animated.AnimatedInterpolation<number> }) {
  return (
    <Animated.View style={{ width: FRAME.w * k, height: FRAME.h * k, overflow: 'hidden', opacity, transform: rise ? [{ translateY: rise }] : [] }}>
      <Animated.View style={{ width: FRAME.w * FRAME.n * k, height: FRAME.h * k, transform: [{ translateX: spin }] }}>
        <Pic name={name} />
      </Animated.View>
    </Animated.View>
  );
}
/** Passe d'une image de la bande à la suivante, sans fondu. */
const steps = (v: Animated.Value, win: Win, count: number, k: number) => {
  const input: number[] = [], output: number[] = [];
  const [a, b] = win;
  for (let i = 0; i < count; i++) {
    const x = -(i % FRAME.n) * FRAME.w * k;
    input.push(a + ((b - a) * i) / count, a + ((b - a) * (i + 1)) / count - 1e-6);
    output.push(x, x);
  }
  return v.interpolate({ inputRange: input, outputRange: output, extrapolate: 'clamp' });
};

/** Seules les cruciformes existent en doré. */
const bolt = (s: ScrewGroup, gold?: boolean) => `vis-${s.head}${gold && s.head === 'croix' ? '-or' : ''}`;

function Screw({ s, v, win, k, gold }: { s: ScrewGroup; v: Animated.Value; win: Win; k: number; gold?: boolean }) {
  const [a, b] = win;
  const out: Win = [a, a + (b - a) * 0.8];
  return (
    // La tige reste cachée sous le bord du trou tant que la vis n'est pas sortie.
    <View style={{ position: 'absolute', left: 0, top: -30 * k, width: FRAME.w * k, height: (30 + FRAME.y + 7) * k, overflow: 'hidden' }}>
      <View style={{ marginTop: 30 * k }}>
        <Bolt name={bolt(s, gold)} k={k} spin={steps(v, win, 32, k)} rise={ramp(v, out, 0, -28 * k)} opacity={ramp(v, [a + (b - a) * 0.8, b], 1, 0)} />
      </View>
    </View>
  );
}

const Tag = ({ id }: { id: string }) => (
  <View style={{ position: 'absolute', right: -7, top: -7, width: 18, height: 18, borderRadius: 9, backgroundColor: HOT, alignItems: 'center', justifyContent: 'center' }}>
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
        accessibilityLabel={`Image animée. ${scene.view} ${reverse ? step.back : step.text}`}
        onLayout={(e) => setW(e.nativeEvent.layout.width)}
        style={{ width: '100%', aspectRatio: W / H, borderRadius: 12, overflow: 'hidden', backgroundColor: TABLE }}>
        {w > 0 && (
          <>
            <Pic name={scene.img} />
            {moves.map((m, i) => <Moving key={i} m={m} v={v} k={k} win={moveWin(m)} />)}
            {groups.flatMap((s) => (scene.screws?.[s.id] ?? []).map(([x, y], i) => {
              const win = scene.alternate ? ([0, 1] as Win) : nextWin();
              return (
                <View key={`${s.id}${i}`} pointerEvents="none" style={{ position: 'absolute', left: (x - FRAME.x) * k, top: (y - FRAME.y) * k, width: FRAME.w * k, height: (FRAME.y + 12) * k }}>
                  <View style={{ position: 'absolute', left: (FRAME.x - 5.5) * k, top: (FRAME.y - 4.6) * k, width: 11 * k, height: 9.4 * k, borderRadius: 6 * k, backgroundColor: '#08080A' }} />
                  {scene.alternate ? <Alternate s={s} v={v} i={i} k={k} gold={scene.gold} /> : <Screw s={s} v={v} win={win} k={k} gold={scene.gold} />}
                  <View style={{ position: 'absolute', left: (FRAME.x - 12) * k, top: (FRAME.y - 11.5) * k, width: 24 * k, height: 23 * k, borderRadius: 12 * k, borderWidth: 2, borderColor: HOT }} />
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
              <Loose key={`${s.id}${i}`} s={s} v={v} win={nextWin()} />
            )))}
          </View>
          {scene.generic
            ? lost.map(({ s }) => <Txt key={s.id} size={14} color="soft">{`${s.id} : ${s.where}`}</Txt>)
            : <Txt size={14} color="soft">{`La source ne dit pas où ${many ? 'elles se trouvent. Repère-les sur l’appareil et marque-les' : 'elle se trouve. Repère-la sur l’appareil et marque-la'} sur ta photo.`}</Txt>}
        </View>
      )}
      <View style={[css.row, { alignItems: 'flex-start' }]}>
        <Txt size={14} color="soft" style={css.fill}>{`${scene.view} ${scene.generic ? 'Cette image ne montre pas ton appareil.' : 'Image de synthèse simplifiée : formes et emplacements approximatifs.'}${moves.some((m) => m.up) ? (reverse ? ' Flèche avec un rond : repose la pièce.' : ' Flèche avec un rond : soulève la pièce vers toi.') : ''}`}</Txt>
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
function Alternate({ s, v, i, k, gold }: { s: ScrewGroup; v: Animated.Value; i: number; k: number; gold?: boolean }) {
  const perHalf = Math.round((180 / PERIOD[s.head]) * FRAME.n);
  const input: number[] = [], output: number[] = [];
  for (let n = 0; n < 4; n++) {
    const a = n * 0.25 + (i % 2) * 0.125;
    for (let j = 0; j < perHalf; j++) {
      const x = -(j % FRAME.n) * FRAME.w * k;
      input.push(a + (0.12 * j) / perHalf, a + (0.12 * (j + 1)) / perHalf - 1e-6);
      output.push(x, x);
    }
  }
  return (
    <View style={{ height: (FRAME.y + 7) * k, overflow: 'hidden' }}>
      <Bolt name={bolt(s, gold)} k={k} spin={v.interpolate({ inputRange: input, outputRange: output, extrapolate: 'clamp' })} />
    </View>
  );
}

/** Une vis dont la place n'est pas connue, montrée entière. */
function Loose({ s, v, win }: { s: ScrewGroup; v: Animated.Value; win: Win }) {
  const k = 1.5;
  return (
    <View style={{ width: FRAME.w * k, height: FRAME.h * k }}>
      <Bolt name={bolt(s)} k={k} spin={steps(v, win, 32, k)} rise={ramp(v, win, 0, -6)} />
      <Tag id={s.id} />
    </View>
  );
}
