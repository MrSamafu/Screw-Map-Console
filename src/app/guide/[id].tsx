import { useKeepAwake } from 'expo-keep-awake';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, type ScrollViewInstance, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { guideById, screwCount, screwsOf } from '../../data/index.ts';
import { sceneOf } from '../../illustrations/index.ts';
import { backward, count, forward, missing, type Progress, ratio, setAll, stepAt, toggle } from '../../lib/progress';
import { useStore } from '../../lib/store';
import { Btn, Case, css, Notice, Txt } from '../../ui/parts';
import { PhotoCard } from '../../ui/PhotoCard';
import { ScrewCard } from '../../ui/ScrewCard';
import { StepScene } from '../../ui/StepScene';
import { mm, useTheme } from '../../ui/theme';

export default function GuideScreen() {
  useKeepAwake();
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { all, update, addPhoto, removePhoto } = useStore();
  const scroll = useRef<ScrollViewInstance>(null);
  const g = guideById(id);
  const p = g && all[g.id];
  useEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [p?.phase, p?.index]);
  if (!g || !p) return <View style={css.page}><Txt>Ouvre d’abord la fiche de l’appareil pour commencer.</Txt><Btn label="Voir les appareils" onPress={() => router.replace('/')} /></View>;

  const set = (fn: (p: Progress) => Progress) => update(g.id, (cur) => fn(cur ?? p));
  const step = stepAt(g, p);
  const scene = step && sceneOf(g, step);
  const screws = step?.screws ?? [];
  // Au remontage, la première phrase de la consigne sert de titre.
  const [first, ...others] = (step?.back ?? '').split(/(?<=\.) /);
  const rest = others.join(' ');
  const putBack = p.phase === 'remontage';
  const left = screws.reduce((n, s) => n + s.n - count(putBack ? p.back : p.out, s), 0);
  const lost = screwsOf(g).filter((s) => missing(p, s) > 0);
  const title = { demontage: 'Démontage', nettoyage: 'Nettoyage', remontage: 'Remontage', fini: 'Bilan' }[p.phase];

  const nextLabel =
    p.phase === 'nettoyage' ? 'Commencer le remontage'
      : left > 0 ? `Continuer, ${left} vis non cochée${left > 1 ? 's' : ''}`
        : p.index === g.steps.length - 1 ? (putBack ? 'Terminer' : 'Passer au nettoyage') : 'Étape suivante';

  const photoCard = step && (
    <PhotoCard
      key={step.id} photo={p.photos[step.id]} screws={screws} editable={!putBack}
      onAdd={(from) => addPhoto(g.id, step.id, from)} onRemove={() => removePhoto(g.id, step.id)}
      onMarks={(marks) => set((c) => (c.photos[step.id] ? { ...c, photos: { ...c.photos, [step.id]: { ...c.photos[step.id], marks } } } : c))}
    />
  );

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen
        options={{
          title: g.name,
          headerRight: () => (
            <Pressable accessibilityRole="button" onPress={() => router.push(`/vis/${g.id}`)} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 }}>
              <Txt bold color="main">Carte des vis</Txt>
            </Pressable>
          ),
        }}
      />
      <View style={{ height: 6, backgroundColor: t.tray }}>
        <View style={{ height: 6, width: `${ratio(g, p) * 100}%`, backgroundColor: t.main }} />
      </View>
      <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={css.page}>
        {step && (
          <>
            <View style={{ gap: 6 }}>
              <Txt size={15} bold color="main">{`${title}, étape ${p.index + 1} sur ${g.steps.length}${step.tool ? `. Outil : ${step.tool}` : ''}`}</Txt>
              <Txt size={putBack ? 24 : 28} bold heading>{putBack ? first : step.title}</Txt>
              {(putBack ? rest : step.text) !== '' && <Txt size={18}>{putBack ? rest : step.text}</Txt>}
              {putBack && <Txt size={15} color="soft">{`Tu refais à l’envers : ${step.title.charAt(0).toLowerCase()}${step.title.slice(1)}.`}</Txt>}
            </View>
            {scene && <StepScene key={`${p.phase}/${step.id}`} scene={scene} step={step} reverse={putBack} />}
            {step.warn && !putBack && <Notice>{step.warn}</Notice>}
            {putBack && photoCard}
            {screws.map((s) => (
              <ScrewCard key={s.id} s={s} p={p} onToggle={(i) => set((c) => toggle(c, s, i))} onAll={(v) => set((c) => setAll(c, s, v))} />
            ))}
            {!putBack && photoCard}
            <View style={{ gap: 6 }}>
              <Txt bold>Ta note</Txt>
              <TextInput
                multiline value={p.notes[step.id] ?? ''} placeholder="Exemple : la vis du haut force un peu" placeholderTextColor={t.soft} accessibilityLabel="Ta note"
                onChangeText={(v) => set((c) => ({ ...c, notes: { ...c.notes, [step.id]: v } }))}
                style={{ backgroundColor: t.card, color: t.ink, borderRadius: 14, minHeight: 72, padding: 14, fontSize: 16, textAlignVertical: 'top' }}
              />
            </View>
          </>
        )}
        {p.phase === 'nettoyage' && (
          <>
            <Txt size={28} bold heading>Nettoie l’intérieur</Txt>
            {g.clean.map((c) => {
              const on = !!p.cleaned[c.id];
              return (
                <Pressable
                  key={c.id} accessibilityRole="checkbox" accessibilityState={{ checked: on }}
                  onPress={() => set((cur) => ({ ...cur, cleaned: { ...cur.cleaned, [c.id]: !on } }))}
                  style={[css.card, { backgroundColor: on ? t.tint : t.card }]}>
                  <View style={[css.row, { justifyContent: 'space-between' }]}>
                    <Txt bold size={18} color={on ? 'onTint' : 'ink'} style={css.fill}>{c.title}</Txt>
                    <Txt bold size={15} color={on ? 'onTint' : 'main'}>{on ? 'Fait' : 'À faire'}</Txt>
                  </View>
                  <Txt color={on ? 'onTint' : 'ink'}>{c.text}</Txt>
                </Pressable>
              );
            })}
            <Notice>Laisse sécher complètement avant de remonter et de rebrancher.</Notice>
          </>
        )}
        {p.phase === 'fini' && (
          <>
            <Txt size={28} bold heading>{lost.length ? 'Il reste des vis dans le plateau' : 'Toutes les vis cochées sont remises'}</Txt>
            {lost.length ? (
              <>
                <Txt>Ne rebranche pas encore. Reviens en arrière pour remettre ces vis.</Txt>
                {lost.map((s) => (
                  <View key={s.id} style={css.row}>
                    <Case id={s.id} />
                    <View style={css.fill}><Txt bold>{`${missing(p, s)} vis de ${mm(s.mm)}`}</Txt><Txt size={15} color="soft">{s.where}</Txt></View>
                  </View>
                ))}
              </>
            ) : (
              <Txt>{`${screwsOf(g).reduce((n, s) => n + count(p.back, s), 0)} vis remises, sur ${screwCount(g)} dans le guide. Rebranche l’appareil et vérifie qu’il démarre et que le ventilateur tourne, s’il en a un.`}</Txt>
            )}
          </>
        )}
      </ScrollView>
      <View style={[css.row, { paddingHorizontal: 18, paddingTop: 10, paddingBottom: insets.bottom + 12, width: '100%', maxWidth: 680, alignSelf: 'center' }]}>
        <Btn kind="soft" label="Retour" disabled={p.phase === 'demontage' && p.index === 0} onPress={() => set((c) => backward(g, c))} />
        {p.phase === 'fini'
          ? <Btn label="Revenir aux appareils" onPress={() => router.dismissTo('/')} style={css.fill} />
          : <Btn label={nextLabel} onPress={() => set((c) => forward(g, c))} style={css.fill} />}
      </View>
    </KeyboardAvoidingView>
  );
}
