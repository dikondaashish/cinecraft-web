import type { Metadata } from "next";
import Header, { Arrow } from "@/components/Header";
import Closing from "@/components/Closing";
import BookingForm from "@/components/BookingForm";
import ActionBar from "@/components/ActionBar";
import Img from "@/components/Img";
import JsonLd from "@/components/JsonLd";
import { inr } from "@/lib/services";
import { homeFaqs } from "@/lib/faq";
import { faqSchema } from "@/lib/schema";
import { site, whatsappLink } from "@/lib/site";
import { reelUrl } from "@/lib/reels";

export const metadata: Metadata = {
  title: "Cinecraft Media: Creative reels and digital marketing in Hanmakonda, Warangal",
  description:
    "Professional reels for brands, creators and events in Hanmakonda and Warangal, delivered the same day. Instagram management, promo videos and wedding shoots. From ₹1,499.",
  alternates: { canonical: "/" },
};

/*
  A simple, quiet page in the spirit of an Apple product page: big centred type, one row of the
  studio's own frames, short lines, three prices, a few questions and the form. Styles: public/assets/simple.css.
*/

// one row of the studio's own work: a brand promo and three reels from its Instagram
const work = [
  { kind: "photo" as const, id: "c-promo-host" as const, alt: "A presenter speaks to camera in a business promo we shot", href: "/work", pos: "50% 30%" },
  { kind: "reel" as const, id: "DgKhWOHzSTS", alt: "A couple's portrait reel, on Instagram" },
  { kind: "reel" as const, id: "DgfAxFXtU_e", alt: "A family function on a flower stage, on Instagram" },
  { kind: "reel" as const, id: "DgH7BJGx3G1", alt: "A saree portrait reel, on Instagram" },
];

const promises = [
  { title: "Same-day delivery", line: "Your reel is edited and on your WhatsApp the same day." },
  { title: "iPhone or cinema camera", line: "Quick and natural, or polished like a film. You choose." },
  { title: "Clear prices", line: `Reels from ${inr(1499)}. No hidden charges after booking.` },
];

const services = [
  { name: "Instagram reels", line: "Shot and edited at your event or shop.", from: 1499, href: "/services/instagram-reels" },
  { name: "Instagram management", line: "Monthly reels and posts, planned and posted for you.", from: 9999, unit: "a month", href: "/services/social-media-management" },
  { name: "Promo videos", line: "Ads for shops, clinics and brands.", from: 9999, href: "/services/ad-films" },
  { name: "Product shoots", line: "Catalogue photos and product reels.", from: 399, unit: "a product", href: "/services/product-photography" },
  { name: "Events and birthdays", line: "Photos, video and a same-day reel.", from: 4999, href: "/services/event-photography" },
  { name: "Weddings", line: "Photos, a film and a teaser reel.", from: 24999, unit: "a day", href: "/services/wedding-photography" },
];

const plans = [
  {
    tag: "For a single reel",
    name: "Instant reel",
    price: 1499,
    lines: ["Up to 1 hour of shooting", "1 edited reel", "Music and captions", "Delivered the same day"],
  },
  {
    tag: "For brands",
    name: "Monthly content",
    price: 9999,
    unit: "a month",
    pick: true,
    lines: ["8 reels and 12 posts", "A plan you approve first", "We post for you", "Monthly reach report"],
  },
  {
    tag: "For your big day",
    name: "Wedding day",
    price: 24999,
    unit: "a day",
    lines: ["Photographer and videographer", "Candid and traditional photos", "A highlight film", "A same-day teaser reel"],
  },
];

export default function Home() {
  return (
    <>
      <Header book="#book" />
      <main id="top" className="s-home">
        <section className="s-hero" aria-labelledby="hero-h">
          <div className="s-wrap">
            <p className="s-eyebrow">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.2 1 3 9.1h4.3L6.6 15 13 6.7H8.6z" fill="currentColor" /></svg>
              Delivered the same day
            </p>
            <h1 id="hero-h">
              Creative reels for brands, <span className="s-dim">creators and events.</span>
            </h1>
            <p className="s-lead">Professional quality, shot in Hanmakonda and Warangal. From {inr(1499)}.</p>
            <div className="s-btns">
              <a className="btn btn--primary" href="#book">
                Book a shoot
                <Arrow />
              </a>
              <a className="btn btn--secondary" href="#packages">View packages</a>
            </div>
            <p className="s-note">Launch prices for our first two months</p>
          </div>
        </section>

        <section className="s-sec s-sec--tight" aria-label="Our work">
          <div className="s-wrap">
            <ul className="s-work" role="list">
              {work.map((w) => (
                <li key={w.id}>
                  {w.kind === "photo" ? (
                    <a href={w.href} aria-label="See our work">
                      <Img id={w.id} alt={w.alt} pos={w.pos} sizes="(min-width: 1200px) 270px, (min-width: 640px) 23vw, 45vw" />
                    </a>
                  ) : (
                    <a href={reelUrl(w.id)} rel="noopener" target="_blank">
                      <img src={`/media/cover-${w.id}.webp`} srcSet={`/media/cover-${w.id}-240.webp 240w, /media/cover-${w.id}.webp 480w`} sizes="(min-width: 1200px) 270px, (min-width: 640px) 23vw, 45vw" alt={w.alt} width="480" height="853" loading="lazy" decoding="async" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <ul className="s-promises" role="list">
              {promises.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="s-sec" id="services" aria-labelledby="services-h">
          <div className="s-wrap">
            <div className="s-head">
              <p className="s-kicker">Services</p>
              <h2 id="services-h">
                Everything your brand needs. <span className="s-dim">One team.</span>
              </h2>
            </div>
            <ol className="s-services">
              {services.map((s, i) => (
                <li key={s.name}>
                  <a href={s.href}>
                    <span className="s-num">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{s.name}</h3>
                    <p>{s.line}</p>
                    <span className="s-from" data-assumed="">
                      From {inr(s.from)}
                      {s.unit ? ` ${s.unit}` : ""}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="s-more">
              <a className="link" href="/services">See all 13 services</a>
            </p>
          </div>
        </section>

        <section className="s-sec" id="packages" aria-labelledby="packages-h">
          <div className="s-wrap">
            <div className="s-head">
              <p className="s-kicker">Packages</p>
              <h2 id="packages-h">
                Pick a plan. <span className="s-dim">Get it the same day.</span>
              </h2>
              <p className="s-lead">Launch prices for two months, GST extra. Found a lower quote? We will beat it.</p>
            </div>
            <div className="s-plans">
              {plans.map((p) => (
                <article key={p.name} className={`s-plan${p.pick ? " is-pick" : ""}`}>
                  {p.pick && <span className="s-badge">Most popular</span>}
                  <p className="s-plan__tag">{p.tag}</p>
                  <h3>{p.name}</h3>
                  <p className="s-price">
                    <strong data-assumed="">{inr(p.price)}</strong>
                    <span>{p.unit ? `${p.unit} · ` : ""}+ GST</span>
                  </p>
                  <ul>
                    {p.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <a className={`btn ${p.pick ? "btn--primary" : "btn--secondary"}`} href="#book">Book this</a>
                </article>
              ))}
            </div>
            <p className="s-more">
              <a className="link" href="/pricing">See every price</a>
            </p>
          </div>
        </section>

        <section className="s-sec" id="faq" aria-labelledby="faq-h">
          <div className="s-wrap s-narrow">
            <div className="s-head">
              <p className="s-kicker">Questions</p>
              <h2 id="faq-h">Before you book.</h2>
            </div>
            <div className="s-faq">
              {homeFaqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="s-sec" id="book" aria-labelledby="book-h">
          <div className="s-wrap s-narrow">
            <div className="s-head">
              <p className="s-kicker">Book</p>
              <h2 id="book-h">Lock in your shoot.</h2>
              <p className="s-lead">Fill this in and WhatsApp opens with your request. Tap Send and we reply with a price.</p>
            </div>
            <div className="s-card">
              <BookingForm />
            </div>
            <p className="s-or">
              Or message us directly on{" "}
              <a className="link" href={whatsappLink()} rel="noopener" target="_blank">WhatsApp</a>
              {site.social.instagram && (
                <>
                  {" "}or{" "}
                  <a className="link" href={site.social.instagram} rel="noopener" target="_blank">Instagram</a>
                </>
              )}
              .
            </p>
          </div>
        </section>
      </main>
      <Closing book="#book" cta={false} />
      <ActionBar book="#book" />
      <JsonLd data={faqSchema(homeFaqs)} />
    </>
  );
}
