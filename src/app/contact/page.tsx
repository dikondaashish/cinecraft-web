import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import BookSection from "@/components/BookSection";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { SplitHero, FaqSection } from "@/components/Blocks";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { homeFaqs } from "@/lib/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Cinecraft Media | Book a Shoot in Hanmakonda, Warangal",
  description:
    "Book a wedding, pre-wedding, function, reels, ad film or product shoot with Cinecraft Media, 5-10-138 Krishnapura, Hanmakonda, Telangana 506001.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Header current="contact" book="#book" />
      <main id="top">
        <SplitHero
          h1="Contact Cinecraft Media in Hanmakonda"
          lead={`Studio at ${site.address.line1}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}. Send your date and venue and we reply with a written quote.`}
          photo="f39702537"
          alt="Softbox lights set up around a white table in the studio"
          book="#book"
          second={{ label: "Get directions", href: site.address.mapsUrl }}
        />
        <BookSection photo="f25511081" alt="A cinema camera with a wide lens, rigged for a shoot" />
        <FaqSection faqs={homeFaqs} photo="f44684748" alt="Hands with fresh mehndi resting on a silk sari" />
      </main>
      <Closing book="#book" photo="f69306462" photoAlt="A camera drone in flight against a pale sky" pos="50% 45%" heading="Or visit the studio in Krishnapura" line="Message us first so the right person is there to show you albums and films." />
      <ActionBar book="#book" />
      <JsonLd data={[faqSchema(homeFaqs), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])]} />
    </>
  );
}
