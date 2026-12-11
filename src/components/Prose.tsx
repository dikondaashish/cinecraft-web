import type { ReactNode } from "react";
import Header from "./Header";
import Closing from "./Closing";
import ActionBar from "./ActionBar";

/** A plain text page (privacy, terms, credits, not found): a centred title, the text, the plain footer. */
export default function Prose({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="top" className="s-home">
        <section className="s-sec s-prose" aria-labelledby="page-h">
          <div className="s-wrap s-narrow">
            <h1 id="page-h">{title}</h1>
            <div className="prose">{children}</div>
          </div>
        </section>
      </main>
      <Closing cta={false} />
      <ActionBar />
    </>
  );
}
