import Logo from "./Logo";

export type NavKey = "services" | "pricing" | "work" | "about" | "contact" | null;

const links: { key: Exclude<NavKey, null>; label: string; href: string }[] = [
  { key: "services", label: "Services", href: "/services" },
  { key: "pricing", label: "Pricing", href: "/pricing" },
  { key: "work", label: "Work", href: "/work" },
  { key: "about", label: "About", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" },
];

/** The fixed bar: the logo, five plain links and one button. `book` is where the button goes on this page. */
export default function Header({ current = null, book = "/contact#book" }: { current?: NavKey; book?: string }) {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <div key={l.key} className="nav__item">
              <a className="nav__link" href={l.href} {...(current === l.key ? { "aria-current": "page" as const } : {})}>
                {l.label}
              </a>
            </div>
          ))}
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
