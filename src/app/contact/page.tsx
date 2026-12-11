import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { PageHead } from "@/components/Blocks";
import { Sec, Cards, FaqList, BookCard } from "@/components/Simple";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { homeFaqs } from "@/lib/faq";
import { site, whatsappLink, telLink, formatPhone } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Cinecraft Media | Book a Shoot in Hanmakonda, Warangal",
  description:
    "Book a wedding, pre-wedding, function, reels, ad film or product shoot with Cinecraft Media, 5-10-138 Krishnapura, Hanmakonda, Telangana 506001.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = whatsappLink();
  const tel = telLink();
  return (
    <>
      <Header current="contact" book="#book" />
      <main id="top" className="s-home">
        <PageHead
          h1="Talk to us"
          lead={`Our studio is in Krishnapura, ${site.address.locality}. Send your date and venue, and we reply with a price.`}
          book="#book"
          second={{ label: "Get directions", href: site.address.mapsUrl }}
        />
        <section className="s-sec s-sec--tight" aria-label="Ways to reach us">
          <div className="s-wrap">
            <Cards
              items={[
                ...(wa ? [{ title: "WhatsApp", line: "The quickest way. Send the date and the place.", href: wa }] : []),
                ...(tel ? [{ title: "Call", line: formatPhone(site.phone), href: tel }] : []),
                { title: "Visit", line: `Krishnapura, ${site.address.locality}. Message us first.`, href: site.address.mapsUrl },
              ]}
            />
          </div>
        </section>
        <Sec id="book" kicker="Book" heading="Lock in your shoot." lead="Fill this in and WhatsApp opens with your request. Tap Send and we reply with a price." narrow>
          <BookCard />
        </Sec>
        <Sec id="faq" kicker="Questions" heading="Before you book." narrow>
          <FaqList faqs={homeFaqs} />
        </Sec>
      </main>
      <Closing book="#book" cta={false} />
      <ActionBar book="#book" />
      <JsonLd data={[faqSchema(homeFaqs), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])]} />
    </>
  );
}
