import { useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { guideById, screwsOf } from '../../data/index.ts';
import { count, missing } from '../../lib/progress';
import { useStore } from '../../lib/store';
import { Case, css, ScrewSide, Txt } from '../../ui/parts';
import { mm, useTheme } from '../../ui/theme';

export default function ScrewMap() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { all } = useStore();
  const g = guideById(id);
  if (!g) return <View style={css.page}><Txt>Ce guide n’existe pas.</Txt></View>;
  const p = all[g.id];
  const inTray = p ? screwsOf(g).reduce((n, s) => n + missing(p, s), 0) : 0;
  return (
    <ScrollView contentContainerStyle={[css.page, { paddingBottom: insets.bottom + 32 }]}>
      <Txt size={28} bold heading>{inTray ? `${inTray} vis dans ton plateau` : 'Ton plateau est vide'}</Txt>
      <Txt color="soft">Prépare une boîte par lettre, ou un tapis avec des cases. {g.name} en demande {screwsOf(g).length}.</Txt>
      {g.steps.flatMap((step) => (step.screws ?? []).map((s) => {
        const wait = p ? missing(p, s) : 0;
        const back = p ? count(p.back, s) : 0;
        const state = wait ? `${wait} dans la case` : back === s.n ? 'Remises' : 'En place';
        return (
          <View key={s.id} style={[css.card, { backgroundColor: wait ? t.tray : t.card }]}>
            <View style={css.row}>
              <Case id={s.id} />
              <View style={css.fill}>
                <Txt bold>{`${s.n} vis de ${mm(s.mm)}`}</Txt>
                <Txt size={15} color="soft">{`${s.where}. ${s.driver}`}</Txt>
              </View>
              <Txt size={15} bold color={back === s.n ? 'ok' : 'ink'}>{state}</Txt>
            </View>
            <ScrewSide s={s} scale={0.6} />
          </View>
        );
      }))}
    </ScrollView>
  );
}
