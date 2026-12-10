import type { ReactNode } from "react";
import type { PhotoId } from "@/lib/photos";
import type { Faq } from "@/lib/services";
import Img from "./Img";
import { Arrow } from "./Header";

const half = "(min-width: 1440px) 628px, (min-width: 1024px) 44vw, calc(100vw - 48px)";

/** The dealt split hero: words on five columns, the photograph from the split line to the right line. */
export function SplitHero({
  h1,
  lead,
  photo,
  alt,
  pos,
  book = "/contact#book",
  second,
  float,
}: {
  h1: string;
  lead: ReactNode;
  photo: PhotoId;
  alt: string;
  pos?: string;
  book?: string;
  second?: { label: string; href: string };
  float?: { tag: string; value: string; title: string };
}) {
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-6">
            <h1 id="hero-h">{h1}</h1>
            <p className="hero__lead">{lead}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={book}>
                Book a shoot
                <Arrow />
              </a>
              {second && (
                <a className="btn btn--secondary" href={second.href}>
                  {second.label}
                </a>
              )}
            </div>
          </div>
          <div className="hero__media span-6 start-7">
            <Img id={photo} alt={alt} sizes={half} priority pos={pos} />
            {float && (
              <div className="ly-float">
                <div className="ly-float__row">
                  <span className="ly-live">{float.tag}</span>
                  <span>{float.value}</span>
                </div>
                <div className="ly-float__title">{float.title}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Text and a list on the left, one photograph on the split line. */
export function ListWithPhoto({
  id,
  heading,
  line,
  rows,
  photo,
  alt,
  link,
}: {
  id: string;
  heading: ReactNode;
  line?: string;
  rows: { name: ReactNode; line: string; value?: ReactNode; href?: string }[];
  photo: PhotoId;
  alt: string;
  link?: { label: string; href: string };
}) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap grid grid--top">
        <div className="span-5">
          <div className="section-head">
            <h2 id={`${id}-h`}>{heading}</h2>
            {line && <p>{line}</p>}
          </div>
          <ul className="rows">
            {rows.map((r, i) => (
              <li key={i}>
                {r.href ? (
                  <a className="rows__name" href={r.href}>{r.name}</a>
                ) : (
                  <span className="rows__name">{r.name}</span>
                )}
                <p>{r.line}</p>
                {r.value && <span className="rows__value">{r.value}</span>}
              </li>
            ))}
          </ul>
          {link && (
            <p className="list-link">
              <a className="link" href={link.href}>{link.label}</a>
            </p>
          )}
        </div>
        <div className="frame frame--photo frame--fill span-6 start-7">
          <Img id={photo} alt={alt} sizes={half} className="frame__img" />
        </div>
      </div>
    </section>
  );
}

/** Two photographs side by side under a heading and one line. */
export function PhotoPair({ id, heading, line, photos }: { id: string; heading: string; line: string; photos: { id: PhotoId; alt: string }[] }) {
  return (
    <section className="section pair" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${id}-h`}>{heading}</h2>
          <p>{line}</p>
        </div>
        <div className="grid">
          {photos.map((p) => (
            <div key={p.id} className="frame frame--photo span-6">
              <Img id={p.id} alt={p.alt} sizes={half} className="frame__img" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A heading and a grid of linked photographs (3 across). */
/** The work grid's tile shapes, in order: a wide, a mid and a narrow tile over a narrow, a mid and a
 * wide one (desktop: 5, 4 and 3 columns; tablet and phone: the wide tiles run two rows tall). */
const shapes = ["wide", "mid", "narrow", "narrow", "mid", "wide"] as const;
export const workShape = (i: number) => `work-grid__item--${shapes[i % shapes.length]}`;

export function PhotoGrid({ id, heading, line, items }: { id: string; heading: string; line?: string; items: { id: PhotoId; alt: string; href: string; pos?: string }[] }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${id}-h`}>{heading}</h2>
          {line && <p>{line}</p>}
        </div>
        <div className="grid work-grid">
          {items.map((w, i) => (
            <a key={w.id} className={`frame frame--photo work-grid__item ${workShape(i)}`} href={w.href} aria-label={w.alt}>
              <Img id={w.id} alt="" sizes="(min-width: 1440px) 410px, (min-width: 640px) 30vw, calc(100vw - 48px)" className="frame__img" pos={w.pos} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The questions on the left, every answer open, beside one photograph on the split line. */
export function FaqSection({ faqs, photo, alt, heading = "Questions" }: { faqs: Faq[]; photo: PhotoId; alt: string; heading?: string }) {
  return (
    <section className="section" id="questions" aria-labelledby="questions-h">
      <div className="wrap">
        <div className="section-head section-head--row">
          <h2 id="questions-h">{heading}</h2>
          <a className="link" href="/contact">Ask us something else</a>
        </div>
        <div className="grid grid--top">
          <div className="faq span-6">
            {faqs.map((f) => (
              <div className="faq__item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <div className="frame frame--photo faq__photo span-6 start-7">
            <Img id={photo} alt={alt} sizes={half} className="frame__img" />
          </div>
        </div>
      </div>
    </section>
  );
}
