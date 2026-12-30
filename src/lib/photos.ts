import { Directory, File, Paths } from 'expo-file-system';

const dir = () => new Directory(Paths.document, 'photos');

/** Copie la photo dans le dossier de l'app et rend son nom : le chemin complet change d'une installation à l'autre sur iOS. */
export async function savePhoto(uri: string): Promise<string> {
  const d = dir();
  if (!d.exists) d.create({ intermediates: true });
  const name = `${Date.now()}.jpg`;
  await new File(uri).copy(new File(d, name));
  return name;
}
export const photoUri = (name: string) => new File(dir(), name).uri;
export function deletePhoto(name: string) {
  const f = new File(dir(), name);
  if (f.exists) f.delete();
}
