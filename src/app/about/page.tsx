import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { PageHead } from "@/components/Blocks";
import { Sec, Cards } from "@/components/Simple";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Cinecraft Media | Photo and Film Studio in Krishnapura, Hanmakonda",
  description:
    "Cinecraft Media is a photo and film studio in Krishnapura, Hanmakonda, shooting weddings, functions, reels, ad films and products across Warangal district.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Header current="about" />
      <main id="top" className="s-home">
        <PageHead
          h1="A small studio in Hanmakonda"
          lead="Reels and content for brands, creators and events, and weddings across Warangal. Shot on iPhone or cinema camera, delivered the same day."
          second={{ label: "See our work", href: "/work" }}
        />
        <Sec id="how" kicker="How we work" heading="Simple, start to finish.">
          <Cards
            cols={2}
            items={[
              { title: "One team", line: "The people who plan your shoot are the people who film and edit it." },
              { title: "A written quote first", line: "Hours, people and what you get, agreed before you pay." },
              { title: "Same-day reels", line: "Edited at the venue and sent before the day ends." },
              { title: "We know the place", line: "The halls, the temples and the rituals, in Telugu and English." },
            ]}
          />
        </Sec>
        <Sec id="where" kicker="Where we shoot" heading="Across Warangal." dim="And beyond." lead="No travel charge inside Hanmakonda, Warangal and Kazipet.">
          <Cards
            items={[
              { title: "Around the studio", line: site.localities.slice(0, 6).join(", ") },
              { title: "Warangal district", line: "Kazipet, Hasanparthy, Narsampet, Parkal, Mulugu and Bhupalpally" },
              { title: "Across Telangana", line: "Jangaon, Karimnagar, Khammam, Mahabubabad and Hyderabad" },
            ]}
          />
          <p className="s-more">
            <a className="link" href={site.address.mapsUrl} rel="noopener" target="_blank">Get directions to the studio</a>
          </p>
        </Sec>
      </main>
      <Closing />
      <ActionBar />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
