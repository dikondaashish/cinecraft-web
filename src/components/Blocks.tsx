import type { ReactNode } from "react";
import { Arrow } from "./Header";

/** The head of an inner page: centred words and two buttons, no photograph (the home page's look). */
export function PageHead({
  h1,
  lead,
  book = "/contact#book",
  second,
  kicker,
}: {
  h1: string;
  lead: ReactNode;
  book?: string;
  second?: { label: string; href: string };
  /** A short line over the heading, such as the starting price. */
  kicker?: string;
}) {
  return (
    <section className="s-pagehead" aria-labelledby="hero-h">
      <div className="s-wrap">
        {kicker && <p className="s-kicker">{kicker}</p>}
        <h1 id="hero-h">{h1}</h1>
        <p className="s-lead">{lead}</p>
        <div className="s-btns">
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
    </section>
  );
}
