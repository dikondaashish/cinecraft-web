"use client";

import { useEffect } from "react";

/**
 * Starts the design kit (nav sheet, forms, hover layer, hero entrance, moments) once React has
 * hydrated the page, so the kit's DOM changes never meet React's hydration check. Pages link to
 * each other with plain <a> tags, so every page load starts the kit fresh.
 */
const files = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

/**
 * A photograph fills its frame with object-fit: cover, so a frame taller than the photograph's own
 * shape shows a cropped, enlarged middle. The static `sizes` only knows the frame's width; this sets
 * each photograph's `sizes` to the width it is really drawn at (the frame's height times the
 * photograph's ratio, when that is wider), so the browser fetches a source sharp enough for the crop.
 * It runs before lazy photographs load, and again when the window changes size.
 */
function fitSizes() {
  for (const img of document.querySelectorAll<HTMLImageElement>("img[srcset][width][height]")) {
    const r = img.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const ratio = Number(img.getAttribute("width")) / Number(img.getAttribute("height"));
    if (!ratio) continue;
    // at most 2.15 times the frame's width: a crop deep enough to need more is a frame to reshape
    const need = Math.ceil(Math.min(Math.max(r.width, r.height * ratio), r.width * 2.15));
    if (img.dataset.drawn !== String(need)) {
      img.dataset.drawn = String(need);
      img.sizes = `${need}px`;
    }
  }
}

export default function KitScripts() {
  useEffect(() => {
    for (const src of files) {
      if (document.querySelector(`script[data-kit="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      s.dataset.kit = src;
      document.body.append(s);
    }
    fitSizes();
    // the kit's moments lay out their stages after it starts: measure once more when they have
    const later = window.setTimeout(fitSizes, 1200);
    let t = 0;
    const onResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(fitSizes, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(later);
      window.clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
