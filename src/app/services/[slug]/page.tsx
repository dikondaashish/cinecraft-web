import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";
import JsonLd from "@/components/JsonLd";
import { PageHead } from "@/components/Blocks";
import { Sec, Cards, FaqList } from "@/components/Simple";
import Img from "@/components/Img";
import { services, getService, inr } from "@/lib/services";
import { serviceSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";
import { largest } from "@/lib/photos";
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

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  return (
    <>
      <Header current="services" />
      <main id="top" className="s-home">
        <PageHead
          h1={s.h1}
          lead={s.lead}
          second={{ label: "See the packages", href: "#packages" }}
          kicker={`From ${inr(s.from)}${s.fromUnit ? ` ${s.fromUnit}` : ""}`}
        />

        <section className="s-sec s-sec--tight" aria-label={s.name}>
          <div className="s-wrap">
            <div className="s-photo">
              <Img id={s.hero} alt={alts[s.hero] || s.heroAlt} sizes="(min-width: 1200px) 1120px, calc(100vw - 40px)" priority />
            </div>
          </div>
        </section>

        <Sec id="included" kicker="What you get" heading="Everything in one booking.">
          <Cards cols={2} items={s.includes.map((r) => ({ title: r.name, line: r.line }))} />
        </Sec>

        <Sec id="packages" kicker="Packages" heading="Pick a package." dim="GST extra." lead="Every quote is written down before you pay an advance.">
          <div className={`s-plans${s.packages.length === 2 ? " s-plans--2" : ""}`}>
            {s.packages.map((p, i) => (
              <article key={p.name} className={`s-plan${i === 0 ? " is-pick" : ""}`}>
                <h3>{p.name}</h3>
                <p className="s-price">
                  <strong data-assumed="">{inr(p.price)}</strong>
                  <span>{p.unit ? `${p.unit} · ` : ""}+ GST</span>
                </p>
                <p className="s-plan__detail">{p.detail}</p>
                <a className={`btn ${i === 0 ? "btn--primary" : "btn--secondary"}`} href="/contact#book">Book this</a>
              </article>
            ))}
          </div>
        </Sec>

        <Sec id="faq" kicker="Questions" heading="Before you book." narrow>
          <FaqList faqs={s.faqs} />
        </Sec>
      </main>
      <Closing heading={`Book ${s.name.toLowerCase()} in Warangal`} />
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
