import { useState } from 'react';
import { Pressable, View } from 'react-native';
import type { ScrewGroup } from '../data/types';
import { flags, type Progress } from '../lib/progress';
import { Btn, Case, css, DP_PER_MM, ScrewHead, ScrewSide, Txt } from './parts';
import { mm, useTheme } from './theme';

type Props = { s: ScrewGroup; p: Progress; onToggle: (i: number) => void; onAll: (v: boolean) => void };

/** Une case du plateau : on coche chaque vis sortie, puis chaque vis remise. */
export function ScrewCard({ s, p, onToggle, onAll }: Props) {
  const t = useTheme();
  const [w, setW] = useState(Infinity);
  const full = (s.mm ?? 0) * DP_PER_MM;
  const fits = full <= w;
  const putBack = p.phase === 'remontage';
  const state = flags(putBack ? p.back : p.out, s);
  const done = state.filter(Boolean).length;
  const verb = putBack ? 'remise' : 'rangée';
  return (
    <View style={[css.card, { backgroundColor: t.tray }]}>
      <View style={css.row}>
        <Case id={s.id} />
        <View style={css.fill}>
          <Txt bold>{`${s.n} vis de ${mm(s.mm)}`}</Txt>
          <Txt size={15} color="soft">{`${s.where}. ${s.driver}`}</Txt>
        </View>
      </View>
      <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ gap: 4 }}>
        <ScrewSide s={s} scale={fits ? 1 : w / full} />
        <Txt size={14} color="soft">{s.mm === undefined ? 'La source ne donne pas la longueur. Mesure une vis et écris-la dans ta note.' : fits ? 'Environ à taille réelle : pose ta vis dessus pour comparer.' : 'Dessin réduit : cette vis est plus longue que l’écran.'}</Txt>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {state.map((on, i) => {
          // Au remontage, une vis pleine attend encore dans la case.
          const filled = putBack ? !on : on;
          return (
            <Pressable
              key={i} accessibilityRole="checkbox" accessibilityState={{ checked: on }}
              accessibilityLabel={`Vis ${i + 1} de la case ${s.id}, ${verb}`} onPress={() => onToggle(i)}
              style={{ padding: 2 }}>
              <ScrewHead head={s.head} filled={filled} />
            </Pressable>
          );
        })}
      </View>
      <View style={[css.row, { justifyContent: 'space-between' }]}>
        <Txt size={15} bold color={done === s.n ? 'ok' : 'ink'} style={css.fill}>
          {`${done} sur ${s.n} ${verb}${done > 1 ? 's' : ''}`}
        </Txt>
        {s.n > 1 && <Btn kind="soft" label={done === s.n ? 'Tout décocher' : 'Tout cocher'} onPress={() => onAll(done !== s.n)} style={{ minHeight: 44, paddingVertical: 8 }} />}
      </View>
    </View>
  );
}
