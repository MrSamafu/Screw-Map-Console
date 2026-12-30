import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { guides, screwCount } from '../data/index.ts';
import type { Guide } from '../data/types';
import { useStore } from '../lib/store';
import { type Progress, ratio } from '../lib/progress';
import { css, ScrewStrip, Txt } from '../ui/parts';
import { nVis, useTheme } from '../ui/theme';

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const phaseName = { demontage: 'Démontage en cours', nettoyage: 'Nettoyage en cours', remontage: 'Remontage en cours', fini: 'Remontage terminé' };

export default function Home() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { all, saveFailed } = useStore();
  const [q, setQ] = useState('');
  const [maker, setMaker] = useState<Guide['maker'] | null>(null);
  const found = guides.filter((g) => (!maker || g.maker === maker) && plain(`${g.name} ${g.maker} ${g.kind} ${g.model}`).includes(plain(q.trim())));
  const makers = [...new Set(guides.map((g) => g.maker))];
  const active = (g: Guide) => !!all[g.id] && all[g.id].phase !== 'fini';
  const rest = found.filter((g) => !active(g));
  const groups: [string, Guide[]][] = [
    ['En cours', found.filter(active)],
    ['Consoles de salon', rest.filter((g) => g.kind === 'console')],
    ['Consoles portables', rest.filter((g) => g.kind === 'portable')],
    ['Manettes', rest.filter((g) => g.kind === 'manette')],
  ];
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[css.page, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32 }]}>
      <View style={{ gap: 6 }}>
        <Txt size={34} bold heading>Que veux-tu ouvrir ?</Txt>
        <Txt color="soft">Démonte, nettoie et remonte. Chaque vis garde sa place.</Txt>
      </View>
      {saveFailed && <Txt color="onWarn" bold>Ta progression ne s’enregistre pas. Vérifie l’espace libre du téléphone.</Txt>}
      <TextInput
        value={q} onChangeText={setQ} placeholder="Chercher un appareil" placeholderTextColor={t.soft}
        accessibilityLabel="Chercher un appareil" autoCorrect={false}
        style={{ backgroundColor: t.card, color: t.ink, borderRadius: 14, minHeight: 52, paddingHorizontal: 16, fontSize: 17 }}
      />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {[null, ...makers].map((m) => {
          const on = m === maker;
          return (
            <Pressable
              key={m ?? 'tout'} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => setMaker(m)}
              style={{ minHeight: 44, paddingHorizontal: 16, borderRadius: 22, justifyContent: 'center', backgroundColor: on ? t.main : t.tray }}>
              <Txt size={15} bold color={on ? 'onMain' : 'ink'}>{m ?? 'Tout'}</Txt>
            </Pressable>
          );
        })}
      </View>
      {groups.map(([title, list]) => list.length > 0 && (
        <View key={title} style={{ gap: 10 }}>
          <Txt size={20} bold heading>{title}</Txt>
          {list.map((g) => <Row key={g.id} g={g} p={all[g.id]} />)}
        </View>
      ))}
      {found.length === 0 && <Txt color="soft">Aucun guide pour « {q.trim()} ». Essaie le nom de la console ou de la marque.</Txt>}
    </ScrollView>
  );
}

function Row({ g, p }: { g: Guide; p?: Progress }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button" onPress={() => router.push(`/console/${g.id}`)}
      style={({ pressed }) => [css.card, { backgroundColor: t.card, opacity: pressed ? 0.8 : 1 }]}>
      <View style={[css.row, { justifyContent: 'space-between' }]}>
        <Txt size={20} bold style={css.fill}>{g.name}</Txt>
        <Txt color="soft" size={15}>{nVis(screwCount(g))}</Txt>
      </View>
      <ScrewStrip g={g} />
      {p ? (
        <View style={{ gap: 6 }}>
          <Txt size={15} bold color="main">{phaseName[p.phase]}</Txt>
          <View style={{ height: 6, borderRadius: 3, backgroundColor: t.tray }}>
            <View style={{ height: 6, borderRadius: 3, backgroundColor: t.main, width: `${Math.max(3, ratio(g, p) * 100)}%` }} />
          </View>
        </View>
      ) : (
        <Txt size={15} color="soft">{`${g.level}, ${g.time.charAt(0).toLowerCase()}${g.time.slice(1)}`}</Txt>
      )}
    </Pressable>
  );
}
