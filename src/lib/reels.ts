/**
 * The studio's own reels from instagram.com/cinecraft_media1. Each has its Instagram cover
 * (public/media/cover-<id>.webp) and a six-second silent preview (public/media/reel-<id>.mp4),
 * both built by scripts/build-media.sh. To add one: download it to .ig-src/<id>.mp4 and .jpg,
 * add it to the script and to this list.
 */
export type Reel = { id: string; title: string };

export const reels: Reel[] = [
  { id: "DgSKsUTzjKe", title: "A wedding ceremony, from the mandapam to the garlands" },
  { id: "DgIHTWUzzkY", title: "Sisters dancing at a wedding" },
  { id: "DgXbNxLT48B", title: "A Telangana pelli baraat at night" },
  { id: "DgKhWOHzSTS", title: "A couple's portrait reel" },
  { id: "DgfAxFXtU_e", title: "A family function on a flower stage" },
  { id: "DgH7BJGx3G1", title: "A saree portrait and the function after" },
];

export const reelUrl = (id: string) => `https://www.instagram.com/cinecraft_media1/reel/${id}/`;
