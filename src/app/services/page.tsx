import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { PageHead } from "@/components/Blocks";
import { Sec, Cards } from "@/components/Simple";
import { byGroup, groups, inr } from "@/lib/services";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Reels, Digital Marketing, Photo & Video Services in Warangal | Cinecraft Media",
  description:
    "Instant Instagram reels, Instagram management, promo videos, product, real estate and event shoots, iPhone and camera shoots, drone, weddings and birthdays in Warangal and Hanmakonda, with launch prices.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Header current="services" />
      <main id="top" className="s-home">
        <PageHead
          h1="Reels, content and shoots in Warangal"
          lead={`Thirteen services for brands, creators and families, from one studio in Hanmakonda. Reels from ${inr(1499)}.`}
          second={{ label: "See the launch prices", href: "/pricing" }}
        />
        {groups.map((g) => (
          <Sec key={g.key} id={g.key} kicker={g.label} heading={g.heading} dim={g.dim}>
            <Cards
              numbered
              items={byGroup(g.key).map((s) => ({
                title: s.name,
                line: s.listLine,
                note: `From ${inr(s.from)}${s.fromUnit ? ` ${s.fromUnit}` : ""}`,
                href: `/services/${s.slug}`,
              }))}
            />
          </Sec>
        ))}
      </main>
      <Closing />
      <ActionBar />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
    </>
  );
}
