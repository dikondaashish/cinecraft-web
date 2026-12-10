import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { SplitHero, PhotoGrid } from "@/components/Blocks";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wedding, Function and Brand Photography from Warangal | Cinecraft Media",
  description:
    "Weddings, haldi and mehndi, pre-wedding locations around Warangal, and brand and product shoots: the kind of work Cinecraft Media shoots in Hanmakonda and Warangal.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const films = site.social.youtube || site.social.instagram;
  return (
    <>
      <Header current="work" />
      <main id="top">
        <SplitHero
          h1="Our shoots in Warangal and Hanmakonda"
          lead="Weddings, functions, reels and products, many of them stills from reels we shot and sent the same day. Every photograph links to the service behind it."
          photo="c-couple-garlands"
          alt="A Telugu bride and groom in garlands after the wedding ritual"
          second={films ? { label: "Watch our films", href: films } : { label: "See the services", href: "/services" }}
        />
        <PhotoGrid
          id="weddings"
          heading="From our own reels"
          line="Stills from weddings and functions we filmed in Warangal district."
          items={[
            { id: "c-blessing", alt: "Family members bless the bride and groom on the wedding stage", href: "/services/wedding-photography" },
            { id: "c-garlands", alt: "The bride and groom on the stage as the priest speaks", href: "/services/wedding-photography" },
            { id: "c-kanyadanam", alt: "The families stand with the couple on the mandapam", href: "/services/wedding-photography" },
            { id: "c-couple-priest", alt: "A decorated kalash during the wedding ritual", href: "/services/wedding-photography" },
            { id: "c-event-dance", alt: "Women in silk sarees dance at a function", href: "/services/event-photography", pos: "50% 40%" },
            { id: "c-family-stage", alt: "Two girls on a flower-decked stage at a family function", href: "/services/event-photography", pos: "50% 40%" },
          ]}
        />
        <PhotoGrid
          id="weddings"
          heading="Weddings"
          line="The pelli, the jeelakarra bellam, the rings and the mehndi."
          items={[
            { id: "f146563252", alt: "Relatives shower the bride and groom with petals", href: "/services/wedding-photography", pos: "50% 35%" },
            { id: "f146484330", alt: "The couple's feet on a carpet of petals", href: "/services/wedding-photography", pos: "50% 70%" },
            { id: "f146724875", alt: "Hands with red bangles hold betel leaves during the kanyadanam", href: "/services/wedding-photography" },
            { id: "f76870345", alt: "The groom slips a ring on the bride's hennaed finger", href: "/services/wedding-photography" },
            { id: "f73647402", alt: "The bride's hennaed hand rests in the groom's", href: "/services/wedding-photography" },
            { id: "f41700722", alt: "The bride pours water over the groom's hands", href: "/services/wedding-photography" },
          ]}
        />
        <PhotoGrid
          id="functions"
          heading="Haldi, mehndi and family functions"
          line="Turmeric, marigolds and silk, graded so the yellows stay yellow."
          items={[
            { id: "c-sisters-dance", alt: "Two sisters in half-sarees at a family wedding", href: "/services/instagram-reels", pos: "50% 35%" },
            { id: "f132249444", alt: "A haldi stage dressed in pink drapes", href: "/services/event-photography", pos: "50% 60%" },
            { id: "f129199843", alt: "A brass bowl of turmeric paste beside a kalash", href: "/services/event-photography" },
            { id: "f174835915", alt: "Mehndi-covered hands on a green and gold sari", href: "/services/event-photography", pos: "50% 45%" },
            { id: "f44684748", alt: "Fresh mehndi on both hands, resting on silk", href: "/services/event-photography" },
            { id: "f146005004", alt: "Brass vessels laid out for a ritual", href: "/services/event-photography", pos: "50% 30%" },
          ]}
        />
        <PhotoGrid
          id="places"
          heading="Pre-wedding locations"
          line="Kakatiya temples and stone within an hour of the studio."
          items={[
            { id: "f21591389", alt: "The carved walls of the Thousand Pillar Temple", href: "/services/pre-wedding-shoots" },
            { id: "f161437875", alt: "Ramappa Temple under a blue sky", href: "/services/pre-wedding-shoots" },
            { id: "f182866212", alt: "A hand on carved temple stone", href: "/services/pre-wedding-shoots" },
            { id: "f21591391", alt: "The Thousand Pillar Temple from the lawn", href: "/services/pre-wedding-shoots" },
            { id: "f90557417", alt: "A camera drone flying past a temple tower", href: "/services/drone-shoots" },
            { id: "f69306462", alt: "A camera drone in flight", href: "/services/drone-shoots" },
          ]}
        />
        <PhotoGrid
          id="brands"
          heading="Brands and products"
          line="Jewellery and food lit for catalogues, promos for local businesses, and the kit we shoot on."
          items={[
            { id: "f128048523", alt: "Gold earrings and a pendant on white stands", href: "/services/product-photography" },
            { id: "f142628067", alt: "A bowl of upma on a dark cloth, lit for a menu", href: "/services/product-photography" },
            { id: "f39702528", alt: "A studio set with softboxes and a camera on a tripod", href: "/services/product-photography" },
            { id: "c-promo-host", alt: "A presenter speaks to camera for a business promo reel", href: "/services/ad-films", pos: "50% 35%" },
            { id: "f137956975", alt: "The back camera of an iPhone Pro we shoot reels on", href: "/services/iphone-shoots" },
            { id: "f25511081", alt: "A cinema camera rigged for a shoot", href: "/services/ad-films" },
          ]}
        />
      </main>
      <Closing photo="f156140521" photoAlt="A camera on a three-axis gimbal, ready for a shoot" />
      <ActionBar />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />
    </>
  );
}
