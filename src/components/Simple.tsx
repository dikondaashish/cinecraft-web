import type { ReactNode } from "react";
import type { Faq } from "@/lib/services";
import BookingForm from "./BookingForm";

/** One block of a simple page: a small red label, a centred heading, an optional line, then its content. */
export function Sec({
  id,
  kicker,
  heading,
  dim,
  lead,
  narrow,
  children,
}: {
  id: string;
  kicker?: string;
  heading: string;
  /** A second, greyed part of the heading. */
  dim?: string;
  lead?: ReactNode;
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="s-sec" id={id} aria-labelledby={`${id}-h`}>
      <div className={`s-wrap${narrow ? " s-narrow" : ""}`}>
        <div className="s-head">
          {kicker && <p className="s-kicker">{kicker}</p>}
          <h2 id={`${id}-h`}>
            {heading}
            {dim && <> <span className="s-dim">{dim}</span></>}
          </h2>
          {lead && <p className="s-lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Text cards in a grid: a title and a line each, optionally numbered and linked. */
export function Cards({
  items,
  numbered,
  cols = 3,
}: {
  items: { title: string; line: string; note?: string; href?: string }[];
  numbered?: boolean;
  cols?: 2 | 3;
}) {
  return (
    <ol className={`s-services${cols === 2 ? " s-services--2" : ""}`}>
      {items.map((it, i) => {
        const inner = (
          <>
            {numbered && <span className="s-num">{String(i + 1).padStart(2, "0")}</span>}
            <h3>{it.title}</h3>
            <p>{it.line}</p>
            {it.note && <span className="s-from" data-assumed="">{it.note}</span>}
          </>
        );
        return <li key={it.title}>{it.href ? <a href={it.href}>{inner}</a> : <div className="s-cardbox">{inner}</div>}</li>;
      })}
    </ol>
  );
}

/** Questions that open on a tap. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="s-faq">
      {faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The booking form in its card. */
export function BookCard({ preset }: { preset?: string }) {
  return (
    <div className="s-card">
      <BookingForm preset={preset} />
    </div>
  );
}
