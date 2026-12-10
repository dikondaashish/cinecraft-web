import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { photos, type PhotoId } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Photograph credits | Cinecraft Media",
  description: "Credits and licences for the photographs on this website.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/credits" },
};

export default function Credits() {
  const list = (Object.keys(photos) as PhotoId[]).filter((id) => photos[id].credit && photos[id].standIn);
  return (
    <Prose title="Photograph credits">
      <p>These photographs are from Wikimedia Commons, used under the licences listed. Some are cropped.</p>
      <ul>
        {list.map((id) => {
          const c = photos[id].credit!;
          return (
            <li key={id}>
              <a href={c.page} rel="noopener">{c.title}</a> by {c.by}, <a href={c.licenceUrl} rel="noopener license">{c.licence}</a>
            </li>
          );
        })}
      </ul>
    </Prose>
  );
}
