import data from "./photos.generated.json";

export type PhotoId = keyof typeof data;

type Photo = {
  width: number;
  height: number;
  sizes: { w: number; src: string; kb: number }[];
  color: string;
  credit: { by: string; licence: string; licenceUrl: string; page: string; source: string; title: string } | null;
  standIn: boolean;
};

export const photos = data as Record<PhotoId, Photo>;

export const photo = (id: PhotoId) => photos[id];

export const srcSet = (id: PhotoId) => photos[id].sizes.map((s) => `${s.src} ${s.w}w`).join(", ");

/** The file closest to `want` pixels wide, used as the plain src. */
export const src = (id: PhotoId, want = 1280) => {
  const s = photos[id].sizes;
  return (s.find((x) => x.w >= want) || s[s.length - 1]).src;
};

/** Absolute URL of the largest file, for Open Graph and schema. */
export const largest = (id: PhotoId) => photos[id].sizes[photos[id].sizes.length - 1].src;
