import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { SplitHero, ListWithPhoto } from "@/components/Blocks";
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
      <main id="top">
        <SplitHero
          h1="The studio in Krishnapura, Hanmakonda"
          lead="Cinecraft Media makes reels and digital content for brands, creators and events, and shoots weddings and family functions across Warangal district: on iPhone or cinema camera, delivered the same day."
          photo="c-event-dance"
          alt="Women in silk sarees dance in a decorated function hall, filmed by Cinecraft Media"
          second={{ label: "See our work", href: "/work" }}
        />
        <ListWithPhoto
          id="how"
          heading="How we work"
          line="The same way for a wedding as for a 30-second ad."
          rows={[
            { name: "One team, start to finish", line: "The people who plan your shoot are the people who film and edit it." },
            { name: "A written quote first", line: "Hours, people and what you get, agreed before you pay an advance." },
            { name: "Same-day reels", line: "A reel edited at the venue and sent before the function ends." },
            { name: "Local places, local words", line: "We know the halls, the temples and the rituals, in Telugu and English." },
          ]}
          photo="c-blessing"
          alt="Family members bless a Telugu bride and groom on the wedding stage"
        />
        <ListWithPhoto
          id="where"
          heading="Where we shoot"
          line="No travel charge inside Hanmakonda, Warangal and Kazipet."
          rows={[
            { name: "Around the studio", line: site.localities.slice(0, 6).join(", ") },
            { name: "Warangal district", line: "Kazipet, Hasanparthy, Narsampet, Parkal, Mulugu and Bhupalpally" },
            { name: "Across Telangana", line: "Jangaon, Karimnagar, Khammam, Mahabubabad and Hyderabad" },
          ]}
          photo="f21591389"
          alt="The carved walls of the Thousand Pillar Temple in Hanmakonda"
          link={{ label: "Get directions to the studio", href: site.address.mapsUrl }}
        />
      </main>
      <Closing photo="f146005004" photoAlt="Brass vessels and a kalash laid out for a ritual" />
      <ActionBar />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
