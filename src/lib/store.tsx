import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { deletePhoto, savePhoto } from './photos';
import type { Progress } from './progress';

type All = Record<string, Progress>;
type Source = 'camera' | 'galerie';
type Store = {
  all: All;
  saveFailed: boolean;
  update: (id: string, fn: (p: Progress | undefined) => Progress) => void;
  reset: (id: string) => void;
  /** Rend un message si la photo n'a pas pu être prise. */
  addPhoto: (guide: string, step: string, from: Source) => Promise<string | null>;
  removePhoto: (guide: string, step: string) => void;
};

const KEY = 'progress:v1';
const PENDING = 'photo-pending:v1';
const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [all, setAll] = useState<All | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const loaded = useRef(false);

  const keep = useCallback(async (guide: string, step: string, asset: ImagePicker.ImagePickerAsset) => {
    const file = await savePhoto(asset.uri);
    setAll((prev) => {
      const p = prev?.[guide];
      if (!prev || !p) return prev;
      const ratio = asset.width && asset.height ? asset.width / asset.height : 4 / 3;
      return { ...prev, [guide]: { ...p, photos: { ...p.photos, [step]: { file, ratio, marks: [] } }, updatedAt: Date.now() } };
    });
  }, []);

  useEffect(() => {
    (async () => {
      let saved: All = {};
      try {
        saved = JSON.parse((await AsyncStorage.getItem(KEY)) ?? '{}');
        loaded.current = true;
      } catch {
        setSaveFailed(true);
      }
      setAll(saved);
      // Android peut fermer l'app pendant que l'appareil photo est ouvert : on récupère alors la photo ici.
      try {
        const pending = await AsyncStorage.getItem(PENDING);
        if (!pending) return;
        await AsyncStorage.removeItem(PENDING);
        const res = await ImagePicker.getPendingResultAsync();
        if (res && 'assets' in res && res.assets?.[0]) {
          const { guide, step } = JSON.parse(pending);
          await keep(guide, step, res.assets[0]);
        }
      } catch {
        // Rien à récupérer.
      }
    })();
  }, [keep]);

  useEffect(() => {
    if (!all || !loaded.current) return;
    AsyncStorage.setItem(KEY, JSON.stringify(all)).then(() => setSaveFailed(false), () => setSaveFailed(true));
  }, [all]);

  const store = useMemo<Store | null>(() => all && {
    all,
    saveFailed,
    update: (id, fn) => setAll((prev) => ({ ...prev, [id]: { ...fn(prev?.[id]), updatedAt: Date.now() } })),
    reset: (id) => {
      Object.values(all[id]?.photos ?? {}).forEach((ph) => deletePhoto(ph.file));
      setAll((prev) => {
        const { [id]: _, ...rest } = prev ?? {};
        return rest;
      });
    },
    addPhoto: async (guide, step, from) => {
      try {
        if (from === 'camera' && !(await ImagePicker.requestCameraPermissionsAsync()).granted) {
          return 'L’accès à l’appareil photo est refusé. Autorise-le dans les réglages du téléphone, ou choisis une photo de la galerie.';
        }
        await AsyncStorage.setItem(PENDING, JSON.stringify({ guide, step }));
        const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.6 };
        const res = from === 'camera' ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
        await AsyncStorage.removeItem(PENDING);
        if (res.canceled || !res.assets[0]) return null;
        const old = all[guide]?.photos[step];
        await keep(guide, step, res.assets[0]);
        if (old) deletePhoto(old.file);
        return null;
      } catch {
        return 'La photo n’a pas pu être enregistrée. Vérifie l’espace libre du téléphone et réessaie.';
      }
    },
    removePhoto: (guide, step) => {
      const old = all[guide]?.photos[step];
      if (old) deletePhoto(old.file);
      setAll((prev) => {
        const p = prev?.[guide];
        if (!prev || !p) return prev;
        const { [step]: _, ...photos } = p.photos;
        return { ...prev, [guide]: { ...p, photos } };
      });
    },
  }, [all, saveFailed, keep]);

  return store ? <Ctx.Provider value={store}>{children}</Ctx.Provider> : null;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('StoreProvider manquant');
  return s;
}
