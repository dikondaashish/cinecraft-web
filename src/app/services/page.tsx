import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import Img from "@/components/Img";
import JsonLd from "@/components/JsonLd";
import { SplitHero } from "@/components/Blocks";
import { byGroup, groups, inr, launchOffer, type Service } from "@/lib/services";
import { alts } from "@/lib/alts";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Reels, Digital Marketing, Photo & Video Services in Warangal | Cinecraft Media",
  description:
    "Instant Instagram reels, Instagram management, promo videos, product, real estate and event shoots, iPhone and camera shoots, drone, weddings and birthdays in Warangal and Hanmakonda, with launch prices.",
  alternates: { canonical: "/services" },
};

function Group({ id, heading, line, list }: { id: string; heading: string; line: string; list: Service[] }) {
  return (
    <section className="section" id={id} style={list.length > 4 ? { ["--h" as string]: 2 } : undefined} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${id}-h`}>{heading}</h2>
          <p>{line}</p>
        </div>
        <div className="grid">
          {list.map((s) => (
            <a key={s.slug} className="tile tile--portrait service-tile span-3" href={`/services/${s.slug}`}>
              <div className="tile__media">
                <Img id={s.hero} alt={alts[s.hero] || s.heroAlt} sizes="(min-width: 1440px) 302px, (min-width: 640px) 22vw, calc(50vw - 30px)" />
              </div>
              <div className="tile__head">
                <h3>{s.name}</h3>
              </div>
              <p className="tile__facts">from {inr(s.from)}{s.fromUnit ? ` ${s.fromUnit}` : ""}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Header current="services" />
      <main id="top">
        <SplitHero
          h1="Reels, content and shoots in Warangal"
          lead={`Thirteen things we make for brands, creators and families, from one studio in Krishnapura, Hanmakonda. ${launchOffer}: reels from ${inr(1499)}.`}
          photo="c-sisters-dance"
          alt="Two sisters in half-sarees pose for a reel at a family wedding"
          second={{ label: "See the launch prices", href: "/pricing" }}
        />
        {groups.map((g) => (
          <Group key={g.key} id={g.key} heading={g.heading} line={g.line} list={byGroup(g.key)} />
        ))}
      </main>
      <Closing photo="f44684748" photoAlt="Hands with fresh mehndi resting on a silk sari" />
      <ActionBar />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
    </>
  );
}
