import type { Photo } from "./validators";

// Not Pick<Photo, …>: the Photo schema itself uses canShowPhoto.
type Consent = { peopleVisible: string; consentConfirmed: boolean };

/** Patient photos stay hidden until written consent is confirmed. */
export const canShowPhoto = ({ peopleVisible, consentConfirmed }: Consent) =>
  peopleVisible !== "patient" || consentConfirmed === true;

export type PhotoItem = { photo: Photo; title: string; text: string };

/**
 * Pairs a section's copy with its photos by file name. A photo that is missing,
 * unpublished or without consent takes its card with it.
 */
export function pickPhotos<T extends { file: string }>(
  photos: Photo[],
  items: readonly T[],
): (Omit<T, "file"> & { photo: Photo })[] {
  return items.flatMap(({ file, ...item }) => {
    const photo = photos.find((p) => p.file === `/images/hospital/${file}`);
    return photo ? [{ ...item, photo }] : [];
  });
}
