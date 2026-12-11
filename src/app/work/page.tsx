import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { PageHead } from "@/components/Blocks";
import Img from "@/components/Img";
import type { PhotoId } from "@/lib/photos";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wedding, Function and Brand Photography from Warangal | Cinecraft Media",
  description:
    "Weddings, haldi and mehndi, pre-wedding locations around Warangal, and brand and product shoots: the kind of work Cinecraft Media shoots in Hanmakonda and Warangal.",
  alternates: { canonical: "/work" },
};

// only the studio's own frames, each a still from a reel it shot
const frames: { id: PhotoId; alt: string; href: string; pos?: string }[] = [
  { id: "c-blessing", alt: "Family members bless the bride and groom on the wedding stage", href: "/services/wedding-photography" },
  { id: "c-sisters-dance", alt: "Two sisters in half-sarees at a family wedding", href: "/services/instagram-reels", pos: "50% 35%" },
  { id: "c-promo-host", alt: "A presenter speaks to camera for a business promo", href: "/services/ad-films", pos: "50% 30%" },
  { id: "c-couple-outdoor", alt: "A couple walks together for a portrait reel", href: "/services/pre-wedding-shoots", pos: "50% 60%" },
  { id: "c-garlands", alt: "The bride and groom on the stage as the priest speaks", href: "/services/wedding-photography" },
  { id: "c-saree-portrait", alt: "A woman in a purple silk saree smiles for a portrait reel", href: "/services/instagram-reels" },
  { id: "c-family-stage", alt: "A family on a flower-decked stage at a function", href: "/services/event-photography", pos: "50% 40%" },
  { id: "c-event-dance", alt: "Women in silk sarees dance at a function", href: "/services/event-photography", pos: "50% 40%" },
  { id: "c-couple-garlands", alt: "A couple in garlands after the wedding ritual", href: "/services/wedding-photography" },
];

export default function WorkPage() {
  const films = site.social.youtube || site.social.instagram;
  return (
    <>
      <Header current="work" />
      <main id="top" className="s-home">
        <PageHead
          h1="Our work"
          lead="Frames from reels we shot in Warangal and Hanmakonda, each one delivered the same day."
          second={films ? { label: "Watch our films", href: films } : { label: "See the services", href: "/services" }}
        />
        <section className="s-sec s-sec--tight" aria-label="Our photographs">
          <div className="s-wrap">
            <ul className="s-gallery" role="list">
              {frames.map((f) => (
                <li key={f.id}>
                  <a href={f.href}>
                    <Img id={f.id} alt={f.alt} pos={f.pos} sizes="(min-width: 1200px) 363px, (min-width: 640px) 31vw, calc(50vw - 25px)" />
                  </a>
                </li>
              ))}
            </ul>
            {site.social.instagram && (
              <p className="s-more">
                <a className="btn btn--secondary" href={site.social.instagram} rel="noopener" target="_blank">
                  See more on Instagram
                </a>
              </p>
            )}
          </div>
        </section>
      </main>
      <Closing />
      <ActionBar />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />
    </>
  );
}
