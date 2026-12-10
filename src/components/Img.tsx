import { photo, srcSet, src, type PhotoId } from "@/lib/photos";

type Props = {
  id: PhotoId;
  alt: string;
  /** The width the picture is shown at, for the browser to pick a file. */
  sizes: string;
  className?: string;
  /** The hero's photograph: fetched first, never lazy. */
  priority?: boolean;
  /** CSS object-position, e.g. "50% 30%". */
  pos?: string;
  hidden?: boolean;
  extra?: Record<string, string>;
};

export default function Img({ id, alt, sizes, className, priority, pos, hidden, extra }: Props) {
  const p = photo(id);
  const style: Record<string, string> = { backgroundColor: p.color };
  if (pos) {
    style["--ly-pos"] = pos;
    style.objectPosition = pos;
  }
  return (
    <img
      className={className}
      src={src(id)}
      srcSet={srcSet(id)}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      data-source={p.standIn ? "stand-in" : "client"}
      data-subject={alt}
      style={style}
      hidden={hidden}
      {...extra}
    />
  );
}
