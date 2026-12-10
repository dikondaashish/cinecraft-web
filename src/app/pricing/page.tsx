import type { Metadata } from "next";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { SplitHero, FaqSection } from "@/components/Blocks";
import { getService, byGroup, inr, launchOffer, type Service, type Faq } from "@/lib/services";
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

function Block({ s }: { s: Service }) {
  return (
    <div className="price-block">
      <h3>
        <a href={`/services/${s.slug}`}>{s.name}</a>
      </h3>
      <ul className="rows">
        {s.packages.map((p) => (
          <li key={p.name}>
            <span className="rows__name">{p.name}</span>
            <p>{p.detail}</p>
            <span className="rows__value" data-assumed="">
              {inr(p.price)}
              {p.unit ? ` ${p.unit}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Group({ id, heading, slugs }: { id: string; heading: string; slugs: string[] }) {
  const list = slugs.map((s) => getService(s)!);
  return (
    <section className="section" id={id} style={{ ["--h" as string]: 2 }} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${id}-h`}>
            {heading}. <span className="muted">Launch prices, GST extra.</span>
          </h2>
        </div>
        <div className="grid grid--top price-grid">
          {list.map((s) => (
            <div key={s.slug} className="span-6">
              <Block s={s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <>
      <Header current="pricing" />
      <main id="top">
        <SplitHero
          h1="Launch prices for reels, content and shoots"
          lead={`${launchOffer}: reels from ${inr(1499)}, iPhone shoots from ${inr(1299)}, Instagram management from ${inr(9999)} a month and weddings from ${inr(24999)} a day. Found a lower quote in Warangal? We will beat it.`}
          photo="c-saree-portrait"
          alt="A woman in a purple silk saree smiles for a portrait reel"
          second={{ label: "Compare the services", href: "/services" }}
        />
        <Group id="brands" heading="Brands and creators" slugs={byGroup("brands").map((s) => s.slug)} />
        <Group id="shoots" heading="Shoots and families" slugs={[...byGroup("styles"), ...byGroup("families")].map((s) => s.slug)} />
        <FaqSection faqs={pricingFaqs} heading="Questions about prices" photo="f44684748" alt="Hands with fresh mehndi resting on a silk sari" />
      </main>
      <Closing photo="f146005004" photoAlt="Brass vessels and a kalash laid out for a ritual" />
      <ActionBar />
      <JsonLd data={[faqSchema(pricingFaqs), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])]} />
    </>
  );
}
