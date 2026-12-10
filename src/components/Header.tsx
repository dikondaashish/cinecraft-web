import { byGroup } from "@/lib/services";
import Img from "./Img";
import Logo from "./Logo";

export type NavKey = "services" | "pricing" | "work" | "about" | "contact" | null;

const brands = byGroup("brands");
const others = [...byGroup("styles"), ...byGroup("families")];

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The fixed bar (nav-mega). `book` is where the main action goes on this page. */
export default function Header({ current = null, book = "/contact#book" }: { current?: NavKey; book?: string }) {
  const cur = (k: NavKey) => (current === k ? { "aria-current": "page" as const } : {});
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="/services" {...cur("services")}>
              Services <Chev />
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-4">
                  <p className="t-label">Brands and creators</p>
                  {brands.map((s) => (
                    <a key={s.slug} href={`/services/${s.slug}`}>
                      {s.name}
                      <span>{s.menuLine}</span>
                    </a>
                  ))}
                </div>
                <div className="menu-col span-4">
                  <p className="t-label">Shoots and families</p>
                  {others.map((s) => (
                    <a key={s.slug} href={`/services/${s.slug}`}>
                      {s.name}
                      <span>{s.menuLine}</span>
                    </a>
                  ))}
                </div>
                <a className="menu-card span-3 start-10" href="/services/instagram-reels">
                  <div className="panel">
                    <Img id="c-sisters-dance" alt="Two sisters in half-sarees pose for a reel at a family wedding" sizes="302px" className="frame__img" pos="50% 30%" />
                  </div>
                  <span className="t-card">Instant reels, same day</span>
                  <span className="t-small muted">Launch price from ₹1,499</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="/pricing" {...cur("pricing")}>Pricing</a></div>
          <div className="nav__item"><a className="nav__link" href="/work" {...cur("work")}>Work</a></div>
          <div className="nav__item"><a className="nav__link" href="/about" {...cur("about")}>About</a></div>
          <div className="nav__item"><a className="nav__link" href="/contact" {...cur("contact")}>Contact</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={book}>Book a shoot</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);
