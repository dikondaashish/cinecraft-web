import type { Metadata } from "next";
import type React from "react";
import Header, { Arrow } from "@/components/Header";
import Closing from "@/components/Closing";
import BookSection from "@/components/BookSection";
import ActionBar from "@/components/ActionBar";
import Img from "@/components/Img";
import JsonLd from "@/components/JsonLd";
import { FaqSection } from "@/components/Blocks";
import { byGroup, inr, launchOffer, type Service } from "@/lib/services";
import { homeFaqs } from "@/lib/faq";
import { faqSchema } from "@/lib/schema";
import { site, whatsappLink } from "@/lib/site";
import { reels, reelUrl } from "@/lib/reels";
import { Film, FilmPause, ReelHover } from "@/components/Film";
import type { PhotoId } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Cinecraft Media: Creative reels and digital marketing in Hanmakonda, Warangal",
  description:
    "Same-day Instagram reels, Instagram management, promo videos, product, real estate and event shoots, weddings and birthdays in Hanmakonda and Warangal. Shot on iPhone or cinema camera. Launch prices from ₹1,499.",
  alternates: { canonical: "/" },
};

/*
  type: service · site-kind other
  the client's own look: the black, white and red of its original logo (start.mjs brand), Outfit, pill buttons.
  hero: hero--centred (a pill, the centred headline, two buttons) with the studio's own reels fanned out
  in the window under it: four stills from its reels and, in the middle, one reel playing.
  nav nav-mega, close close-photo, footer footer-visit, rhythm: dark page, one light band (#packages).
  moments: photo-chapters (#how).
*/

// the fan in the hero: four stills from the studio's reels either side of the one reel that plays,
// (the reels section below links each reel to Instagram)
const fan: { id: PhotoId; pos?: string }[] = [
  { id: "c-couple-outdoor", pos: "50% 72%" },
  { id: "c-saree-portrait" },
  { id: "c-family-stage" },
  { id: "c-couple-garlands" },
];
const centre = reels.find((r) => r.id === "DgIHTWUzzkY")!;

const packages: { name: string; price: number; unit?: string; href: string; lines: string[]; pick?: boolean; photo: PhotoId; alt: string; pos?: string }[] = [
  {
    name: "Instant reel",
    photo: "c-sisters-dance",
    alt: "Two sisters in half-sarees pose for a reel at a family wedding",
    pos: "50% 62%",
    price: 1499,
    href: "/services/instagram-reels",
    lines: ["Up to an hour at your event or shop", "Shot on iPhone or camera", "Edited with music and captions", "On your WhatsApp the same day"],
  },
  {
    name: "Monthly content",
    photo: "c-promo-host",
    alt: "A presenter speaks to camera for a business promo reel we shot in Hanmakonda",
    pos: "50% 28%",
    price: 9999,
    unit: "a month",
    href: "/services/social-media-management",
    pick: true,
    lines: ["8 reels and 12 posts every month", "A content plan you approve first", "Captions, hashtags and posting", "A short report of reach and followers"],
  },
  {
    name: "Wedding day",
    photo: "c-garlands",
    alt: "A bride and groom on the wedding stage while the priest speaks",
    price: 24999,
    unit: "a day",
    href: "/services/wedding-photography",
    lines: ["A photographer and a videographer", "Candid and traditional photos", "A highlight film of the day", "A teaser reel before the guests leave"],
  },
];

// the real marks of the platforms and kit each group works with
const ic = (file: string, alt: string, ink = false, w = 24, h = 24) => (
  <img className={`ic ic-24${ink ? " ic-ink" : ""}`} src={`/assets/icons/${file}.svg`} alt={alt} width={w} height={h} loading="lazy" />
);

function GroupHead({ label, icons }: { label: string; icons: React.ReactNode }) {
  return (
    <div className="group-head ic-dark">
      <p className="price-group">{label}</p>
      <span className="group-head__icons">{icons}</span>
    </div>
  );
}

function ServiceRows({ list }: { list: Service[] }) {
  return (
    <ul className="rows rows--tight">
      {list.map((s) => (
        <li key={s.slug}>
          <a className="rows__name" href={`/services/${s.slug}`}>{s.name}</a>
          <p>{s.listLine}</p>
          <span className="rows__value" data-assumed="">from {inr(s.from)}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <Header book="#book" />
      <main id="top">
        <section className="hero hero--centred hero--reels" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__c">
                <a className="pill" href="#packages">
                  <span className="pill__bolt"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.2 1 3 9.1h4.3L6.6 15 13 6.7H8.6z" fill="currentColor" /></svg>Delivered the same day</span>
                  <span className="muted">Launch prices for two months</span>
                </a>
                <h1 id="hero-h">Creative reels for brands, creators and events</h1>
                <p className="hero__lead">
                  Professional reels shot on iPhone or cinema camera in Hanmakonda, delivered the same day. From {inr(1499)}.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#book">
                    Book a shoot
                    <Arrow />
                  </a>
                  <a className="btn btn--secondary btn--wa" href={whatsappLink()} rel="noopener" target="_blank">
                    <img src="/assets/icons/whatsapp.svg" alt="" width="18" height="18" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="hero__window fan-window">
                <div className="fan">
                  {fan.slice(0, 2).map((f, i) => (
                    <div key={f.id} className={`fan__card fan__card--${i + 1}`} aria-hidden="true">
                      <div className="fan__frame">
                        <Img id={f.id} alt="" sizes="(min-width: 640px) 200px, 140px" className="fan__img" pos={f.pos} extra={{ loading: i === 0 ? "lazy" : "eager" }} />
                      </div>
                    </div>
                  ))}
                  <div className="fan__card fan__card--3">
                    <div className="fan__frame" aria-hidden="true">
                      <Film id="fan-film" className="fan__img" src={`/media/reel-${centre.id}.mp4`} poster={`/media/reel-${centre.id}.webp`} width={480} height={853} priority />
                      <span className="fan__live" />
                    </div>
                    <FilmPause target="fan-film" className="fan__pause" />
                  </div>
                  {fan.slice(2).map((f, i) => (
                    <div key={f.id} className={`fan__card fan__card--${i + 4}`} aria-hidden="true">
                      <div className="fan__frame">
                        <Img id={f.id} alt="" sizes="(min-width: 640px) 200px, 140px" className="fan__img" pos={f.pos} extra={{ loading: i === 1 ? "lazy" : "eager" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services" style={{ ["--hm" as string]: 2 }} aria-labelledby="services-h">
          <div className="wrap">
            <div className="section-head section-head--split">
              <div>
                <h2 id="services-h">
                  Thirteen services, one team. <span className="muted">Launch prices, GST extra.</span>
                </h2>
              </div>
              <a className="btn btn--secondary" href="/services">See every service</a>
            </div>
            <div className="grid grid--top">
              <div className="span-6">
                <GroupHead label="For brands and creators" icons={<>{ic("instagram", "Instagram")}{ic("youtube", "YouTube", false, 34, 24)}{ic("whatsapp", "WhatsApp")}</>} />
                <ServiceRows list={byGroup("brands")} />
              </div>
              <div className="span-6 start-7">
                <GroupHead label="How we shoot" icons={<>{ic("apple", "Apple iPhone", true, 20, 24)}{ic("dji", "DJI drones", true, 40, 24)}</>} />
                <ServiceRows list={byGroup("styles")} />
                <div className="price-group--next">
                  <GroupHead label="For families" icons={null} />
                </div>
                <ServiceRows list={byGroup("families")} />
              </div>
            </div>
          </div>
        </section>

        <section className="section ground-inverse" id="packages" style={{ ["--hm" as string]: 2 }} aria-labelledby="packages-h">
          <div className="wrap">
            <div className="section-head section-head--split">
              <div>
                <h2 id="packages-h">
                  Launch prices for two months. <span className="muted">Found a lower quote? We will beat it.</span>
                </h2>
              </div>
              <a className="btn btn--primary" href="#book">
                Book at launch prices
                <Arrow />
              </a>
            </div>
            <div className="grid grid--top plans">
              {packages.map((p) => (
                <article key={p.name} className={`card card--plan plan span-4${p.pick ? " is-featured" : ""}`}>
                  <div className="plan__pic">
                    <Img id={p.photo} alt={p.alt} pos={p.pos} sizes="(min-width: 1440px) 400px, (min-width: 640px) 30vw, calc(100vw - 48px)" />
                  </div>
                  {p.pick && <p className="plan__badge">Our pick</p>}
                  <h3>
                    <a href={p.href}>{p.name}</a>
                  </h3>
                  <p className="price">
                    <span className="t-stat" data-assumed="">{inr(p.price)}</span>
                    {p.unit && <span className="muted">{p.unit}</span>}
                  </p>
                  <ul className="plan__list">
                    {p.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how" data-moment="photo-chapters" aria-labelledby="how-h">
          <div className="wrap mo-ph">
            <div className="mo-ph__head">
              <h2 id="how-h">How a same-day reel works</h2>
              <p>From your WhatsApp message to the finished reel, usually before the day is out.</p>
            </div>
            <ol className="mo-ph__list">
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <Img id="f25511081" alt="A cinema camera with a wide lens, rigged and ready for a shoot" sizes="(min-width: 1440px) 1280px, 100vw" />
                </figure>
                <h3>1. Message us on WhatsApp</h3>
                <p>Tell us what, where and when. We reply with a price and a time, and that is the booking.</p>
              </li>
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <Img id="f137956975" alt="The three-lens back camera of the iPhone Pro we shoot reels on" sizes="(min-width: 1440px) 1280px, 100vw" />
                </figure>
                <h3>2. We shoot on iPhone or cinema camera</h3>
                <p>iPhone when you want it quick and natural, a cinema camera and gimbal when it has to look like a film.</p>
              </li>
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <Img id="c-blessing" alt="Family members bless a Telugu bride and groom on the wedding stage, a still from one of our reels" sizes="(min-width: 1440px) 1280px, 100vw" />
                </figure>
                <h3>3. The reel reaches you the same day</h3>
                <p>Edited with music, captions and colour, and sent to your WhatsApp ready to post.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="reels" aria-labelledby="reels-h">
          <div className="wrap">
            <div className="section-head section-head--split">
              <div>
                <h2 id="reels-h">
                  Reels from our Instagram. <span className="muted">Shot and cut by our own team.</span>
                </h2>
              </div>
              <a className="btn btn--secondary" href={site.social.instagram} rel="noopener" target="_blank">
                Follow us on Instagram
              </a>
            </div>
            <ul className="grid reels" role="list">
              {reels
                .filter((r) => r.id !== centre.id)
                .slice(0, 4)
                .map((r) => (
                  <li key={r.id} className="span-3">
                    <a className="reel" data-reel href={reelUrl(r.id)} rel="noopener" target="_blank" aria-label={`${r.title}, on Instagram`}>
                      <img className="reel__cover" src={`/media/cover-${r.id}.webp`} srcSet={`/media/cover-${r.id}-240.webp 240w, /media/cover-${r.id}.webp 480w`} sizes="(min-width: 1440px) 302px, (min-width: 640px) 22vw, calc(50vw - 30px)" alt="" width="480" height="853" loading="lazy" decoding="async" />
                      <video className="reel__clip" src={`/media/reel-${r.id}.mp4`} poster={`/media/reel-${r.id}.webp`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
                      <span className="reel__play" aria-hidden="true">
                        <svg viewBox="0 0 16 16"><path d="M5 3.5v9l7.5-4.5z" fill="currentColor" /></svg>
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
          <ReelHover list="#reels .reels" />
        </section>

        <FaqSection faqs={homeFaqs} photo="c-event-dance" alt="Women in silk sarees dance at a function in Hanmakonda, a still from one of our reels" />

        <BookSection photo="f39702537" alt="Softbox lights set up around a white table in the studio" />
      </main>
      <Closing book="#book" photo="f69306462" photoAlt="A camera drone in flight against a pale sky" pos="50% 45%" />
      <ActionBar book="#book" />
      <JsonLd data={faqSchema(homeFaqs)} />
    </>
  );
}
