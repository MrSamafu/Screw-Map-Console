import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import type { ScrewGroup } from '../data/types';
import { photoUri } from '../lib/photos';
import type { Mark, Photo } from '../lib/progress';
import { Btn, css, Txt } from './parts';
import { mm, useTheme } from './theme';

type Props = {
  photo?: Photo;
  screws: ScrewGroup[];
  editable: boolean;
  onAdd: (from: 'camera' | 'galerie') => Promise<string | null>;
  onRemove: () => void;
  onMarks: (marks: Mark[]) => void;
};

export function PhotoCard({ photo, screws, editable, onAdd, onRemove, onMarks }: Props) {
  const t = useTheme();
  const [group, setGroup] = useState(screws[0]?.id);
  const [w, setW] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const add = async (from: 'camera' | 'galerie') => setError(await onAdd(from));

  if (!photo) {
    if (!editable) return null;
    return (
      <View style={[css.card, { backgroundColor: t.card }]}>
        <Txt bold>Ta photo de repère</Txt>
        <Txt size={15} color="soft">
          {screws.length ? 'Prends une photo avant de dévisser, puis touche chaque vis sur l’image pour marquer sa place.' : 'Une photo maintenant t’aidera au remontage.'}
        </Txt>
        <View style={css.row}>
          <Btn kind="soft" label="Prendre une photo" onPress={() => add('camera')} style={css.fill} />
          <Btn kind="soft" label="Galerie" onPress={() => add('galerie')} />
        </View>
        {error && <Txt size={15} color="onWarn" bold>{error}</Txt>}
      </View>
    );
  }

  const h = w / photo.ratio;
  const place = (x: number, y: number) => {
    if (!editable || !group || !w) return;
    const marks = [...photo.marks, { x: x / w, y: y / h, g: group }];
    onMarks(marks);
    const s = screws.find((v) => v.id === group);
    if (s && marks.filter((m) => m.g === group).length >= s.n) {
      const next = screws.find((v) => marks.filter((m) => m.g === v.id).length < v.n);
      if (next) setGroup(next.id);
    }
  };
  return (
    <View style={[css.card, { backgroundColor: t.card }]}>
      <Txt bold>Ta photo de repère</Txt>
      {editable && screws.length > 0 && (
        <>
          <Txt size={15} color="soft">Choisis une case, puis touche la vis sur l’image. Touche un repère pour l’enlever.</Txt>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {screws.map((s) => {
              const on = s.id === group;
              return (
                <Pressable
                  key={s.id} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => setGroup(s.id)}
                  style={{ minHeight: 44, paddingHorizontal: 14, borderRadius: 22, justifyContent: 'center', backgroundColor: on ? t.main : t.tray }}>
                  <Txt size={15} bold color={on ? 'onMain' : 'ink'}>{`${s.id}${s.mm === undefined ? '' : `, ${mm(s.mm)}`}  ${photo.marks.filter((m) => m.g === s.id).length}/${s.n}`}</Txt>
                </Pressable>
              );
            })}
          </View>
        </>
      )}
      <View key="photo" onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ width: '100%', aspectRatio: photo.ratio, borderRadius: 12, overflow: 'hidden', backgroundColor: t.tray }}>
        <Pressable
          accessibilityLabel="Photo de l’étape" style={{ flex: 1 }}
          onPress={(e) => {
            // Dans le navigateur, un clic donne offsetX au lieu de locationX.
            const n = e.nativeEvent as typeof e.nativeEvent & { offsetX?: number; offsetY?: number };
            place(n.locationX ?? n.offsetX ?? 0, n.locationY ?? n.offsetY ?? 0);
          }}>
          <Image pointerEvents="none" source={{ uri: photoUri(photo.file) }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
        </Pressable>
        {w > 0 && photo.marks.map((m, i) => (
          <Pressable
            key={i} disabled={!editable} accessibilityLabel={`Repère de la case ${m.g}`} hitSlop={6}
            onPress={() => onMarks(photo.marks.filter((_, j) => j !== i))}
            style={{ position: 'absolute', left: m.x * w - 15, top: m.y * h - 15, width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: '#FFFFFF', backgroundColor: '#4B3FA7', alignItems: 'center', justifyContent: 'center' }}>
            <Text allowFontScaling={false} style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 15 }}>{m.g}</Text>
          </Pressable>
        ))}
      </View>
      {editable && (
        <View style={css.row}>
          <Btn kind="soft" label="Reprendre la photo" onPress={() => add('camera')} style={css.fill} />
          <Btn kind="soft" label="Supprimer" onPress={onRemove} />
        </View>
      )}
      {error && <Txt size={15} color="onWarn" bold>{error}</Txt>}
    </View>
  );
}
