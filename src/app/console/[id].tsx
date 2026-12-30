import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { guideById, screwCount } from '../../data/index.ts';
import { start } from '../../lib/progress';
import { useStore } from '../../lib/store';
import { Btn, css, Notice, Txt } from '../../ui/parts';
import { nVis, useTheme } from '../../ui/theme';

export default function Console() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { all, update, reset } = useStore();
  const [confirm, setConfirm] = useState(false);
  const g = guideById(id);
  if (!g) return <View style={css.page}><Txt>Ce guide n’existe pas.</Txt></View>;
  const p = all[g.id];
  const go = () => {
    if (!p) update(g.id, () => start());
    router.push(`/guide/${g.id}`);
  };
  const list = (title: string, items: string[]) => (
    <View style={{ gap: 6 }}>
      <Txt size={20} bold heading>{title}</Txt>
      {items.map((x) => <Txt key={x}>{x}</Txt>)}
    </View>
  );
  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: '' }} />
      <ScrollView contentContainerStyle={[css.page, { paddingTop: 4 }]}>
        <Txt size={34} bold heading>{g.name}</Txt>
        <View style={[css.card, { backgroundColor: t.tint }]}>
          <Txt bold color="onTint">Vérifie d’abord ton modèle</Txt>
          <Txt color="onTint">{g.model}</Txt>
        </View>
        <View style={[css.row, { alignItems: 'flex-start' }]}>
          {[['Difficulté', g.level], ['Durée', g.time], ['À suivre', nVis(screwCount(g))]].map(([k, v]) => (
            <View key={k} style={css.fill}><Txt size={14} color="soft">{k}</Txt><Txt bold>{v}</Txt></View>
          ))}
        </View>
        {list('Outils', g.tools)}
        {list('Pour nettoyer', g.supplies)}
        <View style={{ gap: 10 }}>{g.warnings.map((w) => <Notice key={w}>{w}</Notice>)}</View>
        <View style={{ gap: 2 }}>
          <Txt size={20} bold heading>Sources</Txt>
          <Txt size={15} color="soft">Les étapes et les longueurs de vis viennent de ces guides. Screw Map Console n’est lié ni à iFixit ni aux fabricants.</Txt>
          {g.sources.map((s) => (
            <Pressable key={s.url} accessibilityRole="link" onPress={() => Linking.openURL(s.url)} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Txt color="main" size={15} style={{ textDecorationLine: 'underline' }}>{s.label}</Txt>
            </Pressable>
          ))}
        </View>
        {p && (confirm ? (
          <View style={[css.card, { backgroundColor: t.card }]}>
            <Txt bold>Tout effacer pour {g.name} ?</Txt>
            <Txt>Les vis cochées, les notes et les photos de ce démontage seront supprimées.</Txt>
            <View style={css.row}>
              <Btn kind="soft" label="Garder" onPress={() => setConfirm(false)} style={css.fill} />
              <Btn label="Effacer" onPress={() => { reset(g.id); setConfirm(false); }} style={css.fill} />
            </View>
          </View>
        ) : <Btn kind="soft" label="Recommencer à zéro" onPress={() => setConfirm(true)} />)}
      </ScrollView>
      <View style={{ paddingHorizontal: 18, paddingTop: 10, paddingBottom: insets.bottom + 12, width: '100%', maxWidth: 680, alignSelf: 'center' }}>
        <Btn label={!p ? 'Commencer le démontage' : p.phase === 'fini' ? 'Voir le bilan' : 'Reprendre où j’en étais'} onPress={go} />
      </View>
    </View>
  );
}
