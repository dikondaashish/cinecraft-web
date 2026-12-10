import { site } from "@/lib/site";

/**
 * The studio's original logo (public/brand, cut from the black original by scripts/build-logo.mjs):
 * the camera, "Cinecraft" and "media", without the tagline, which is too small to read in the bar.
 */
export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <a className="nav__logo" href={href} aria-label={`${site.name}, home`}>
      <img className="logo__img" src="/brand/logo-100.webp" srcSet="/brand/logo-50.webp 109w, /brand/logo-100.webp 218w" sizes="(max-width: 639px) 83px, 100px" alt="" width="218" height="100" />
    </a>
  );
}
