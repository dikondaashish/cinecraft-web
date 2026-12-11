import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { PageHead } from "@/components/Blocks";
import { Sec, FaqList } from "@/components/Simple";
import { byGroup, inr, type Service, type Faq } from "@/lib/services";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Launch Prices: Reels, Instagram Management, Photo & Video in Warangal | Cinecraft Media",
  description:
    "Launch prices for our first two months: same-day reels from ₹1,499, iPhone shoots from ₹1,299, Instagram management from ₹9,999 a month, weddings from ₹24,999 a day, in Warangal and Hanmakonda.",
  alternates: { canonical: "/pricing" },
};

const pricingFaqs: Faq[] = [
  { q: "How long do the launch prices last?", a: "For bookings made in our first two months. Book on WhatsApp and the price on your quote is the one you pay, whenever the shoot is." },
  { q: "Are these the final prices?", a: "They are starting prices. Your quote depends on the hours, the number of functions and travel, and it is written down before you pay anything." },
  { q: "How much advance do we pay?", a: "An advance holds the date; the amount is on your quote. The rest is paid on delivery." },
  { q: "Is there a travel charge?", a: "Not inside Hanmakonda, Warangal and Kazipet. Further out, travel and stay are added to the quote." },
];

function PriceCard({ s }: { s: Service }) {
  return (
    <article className="s-pricecard">
      <h3>
        <a href={`/services/${s.slug}`}>{s.name}</a>
      </h3>
      <ul>
        {s.packages.map((p) => (
          <li key={p.name}>
            <span>{p.name}</span>
            <strong data-assumed="">
              {inr(p.price)}
              {p.unit ? <small> {p.unit}</small> : null}
            </strong>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Group({ id, kicker, heading, list }: { id: string; kicker: string; heading: string; list: Service[] }) {
  return (
    <Sec id={id} kicker={kicker} heading={heading} dim="GST extra.">
      <div className="s-pricegrid">
        {list.map((s) => (
          <PriceCard key={s.slug} s={s} />
        ))}
      </div>
    </Sec>
  );
}

export default function PricingPage() {
  return (
    <>
      <Header current="pricing" />
      <main id="top" className="s-home">
        <PageHead
          h1="Launch prices for reels, content and shoots"
          lead={`Reels from ${inr(1499)}, Instagram management from ${inr(9999)} a month, weddings from ${inr(24999)} a day. For our first two months. Found a lower quote? We will beat it.`}
          second={{ label: "Compare the services", href: "/services" }}
        />
        <Group id="brands" kicker="For brands and creators" heading="Content prices." list={byGroup("brands")} />
        <Group id="shoots" kicker="Shoots and families" heading="Shoot prices." list={[...byGroup("styles"), ...byGroup("families")]} />
        <Sec id="faq" kicker="Questions" heading="About prices." narrow>
          <FaqList faqs={pricingFaqs} />
        </Sec>
      </main>
      <Closing />
      <ActionBar />
      <JsonLd data={[faqSchema(pricingFaqs), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])]} />
    </>
  );
}
