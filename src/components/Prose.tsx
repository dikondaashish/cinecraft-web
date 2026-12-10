import type { ReactNode } from "react";
import Header from "./Header";
import ActionBar from "./ActionBar";
import { site } from "@/lib/site";

/** A plain text page (privacy, terms, credits): one section, the footer's legal row. */
export default function Prose({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="top">
        <section className="section prose-page" aria-labelledby="page-h">
          <div className="wrap">
            <div className="prose">
              <h1 id="page-h">{title}</h1>
              {children}
            </div>
          </div>
        </section>
      </main>
      <footer className="footer prose-footer">
        <div className="wrap">
          <div className="footer__legal">
            <span>
              © 2026 {site.name} &nbsp; <a href="/">Home</a> &nbsp; <a href="/privacy">Privacy</a> &nbsp; <a href="/terms">Terms</a>
            </span>
            <a className="credits" href="/credits">Photographs via Wikimedia Commons</a>
          </div>
        </div>
      </footer>
      <ActionBar />
    </>
  );
}
