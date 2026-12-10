import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { SplitHero, ListWithPhoto, PhotoPair, FaqSection } from "@/components/Blocks";
import { services, getService, inr } from "@/lib/services";
import { serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";
import { largest, type PhotoId } from "@/lib/photos";
import { absoluteUrl } from "@/lib/site";
import { alts } from "@/lib/alts";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    keywords: s.keywords,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: {
      type: "website",
      url: absoluteUrl(`/services/${s.slug}`),
      title: s.metaTitle,
      description: s.metaDescription,
      images: [{ url: largest(s.hero), alt: s.heroAlt }],
    },
  };
}



// a closing photograph the page has not shown above
const closers: { id: PhotoId; alt: string }[] = [
  { id: "f44684748", alt: "Hands with fresh mehndi resting on a silk sari" },
  { id: "f146005004", alt: "Brass vessels and a kalash laid out for a ritual" },
  { id: "f69306462", alt: "A camera drone in flight against a pale sky" },
  { id: "f129199843", alt: "A brass bowl of turmeric paste beside a kalash" },
];

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const used = new Set<PhotoId>([s.hero, s.includesPhoto, ...s.pair.photos]);
  const [faqPhoto, close] = closers.filter((c) => !used.has(c.id));

  return (
    <>
      <Header current="services" />
      <main id="top">
        <SplitHero
          h1={s.h1}
          lead={s.lead}
          photo={s.hero}
          alt={s.heroAlt}
          second={{ label: "See the packages", href: "#packages" }}
          float={{ tag: "From", value: `${inr(s.from)}${s.fromUnit ? ` ${s.fromUnit}` : ""}`, title: s.name }}
        />

        <ListWithPhoto
          id="included"
          heading="What a booking includes"
          rows={s.includes.map((r) => ({ name: r.name, line: r.line }))}
          photo={s.includesPhoto}
          alt={alts[s.includesPhoto] || s.name}
        />

        <section className="section" id="packages" aria-labelledby="packages-h">
          <div className="wrap">
            <div className="section-head section-head--row">
              <div>
                <h2 id="packages-h">
                  Packages and prices. <span className="muted">Starting prices, GST extra.</span>
                </h2>
              </div>
              <a className="link" href="/pricing">Compare every service</a>
            </div>
            <div className="grid grid--top">
              {s.packages.map((p) => (
                <article key={p.name} className={`card card--plan span-${s.packages.length === 2 ? 6 : 4}`}>
                  <h3>{p.name}</h3>
                  <p className="price">
                    <span className="t-stat" data-assumed="">{inr(p.price)}</span>
                    {p.unit && <span className="muted">{p.unit}</span>}
                  </p>
                  <p>{p.detail}</p>
                </article>
              ))}
            </div>
            <p className="packages-note t-small muted">Every quote is written down before you pay an advance: the people, the hours and what you get.</p>
          </div>
        </section>

        <PhotoPair
          id="photos"
          heading={s.pair.heading}
          line={s.pair.line}
          photos={s.pair.photos.map((id) => ({ id, alt: alts[id] || s.name }))}
        />

        <FaqSection faqs={s.faqs} heading={`Questions about ${s.name.toLowerCase()}`} photo={faqPhoto.id} alt={faqPhoto.alt} />
      </main>
      <Closing photo={close.id} photoAlt={close.alt} heading={`Book ${s.name.toLowerCase()} in Warangal`} />
      <ActionBar />
      <JsonLd
        data={[
          serviceSchema(s),
          faqSchema(s.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.name, path: `/services/${s.slug}` },
          ]),
        ]}
      />
    </>
  );
}
