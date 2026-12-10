import { site, whatsappLink, telLink, formatPhone } from "@/lib/site";
import Logo from "./Logo";
import { Arrow } from "./Header";

type Props = {
  /** Where "Book a shoot" goes on this page. */
  book?: string;
  heading?: string;
  line?: string;
  /** false on a page that ends with its own booking form. */
  cta?: boolean;
};

/** The end of every page: one short call to book, then a plain footer. No photograph. */
export default function Closing({
  book = "/contact#book",
  heading = "Ready when you are.",
  line = "Send the date and the place on WhatsApp. We reply with a price.",
  cta = true,
}: Props) {
  const wa = whatsappLink();
  const tel = telLink();
  return (
    <footer className={`s-foot${cta ? "" : " s-foot--plain"}`} aria-label="Footer">
      {cta && (
      <div className="s-wrap s-cta">
        <h2 id="close-h">{heading}</h2>
        <p className="s-lead">{line}</p>
        <div className="s-btns">
          <a className="btn btn--primary" href={book}>
            Book a shoot
            <Arrow />
          </a>
          {wa && (
            <a className="btn btn--secondary btn--wa" href={wa} rel="noopener" target="_blank">
              <img src="/assets/icons/whatsapp.svg" alt="" width="18" height="18" />
              WhatsApp us
            </a>
          )}
        </div>
      </div>
      )}
      <div className="s-wrap s-foot__grid">
        <div className="s-foot__brand">
          <Logo />
          <p>
            {site.address.line1}, {site.address.locality}
          </p>
          <p className="s-foot__contact">
            {tel && <a href={tel}>{formatPhone(site.phone)}</a>}
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          </p>
        </div>
        <nav className="s-foot__col" aria-label="Services">
          <h3>Services</h3>
          <a href="/services/instagram-reels">Instagram reels</a>
          <a href="/services/social-media-management">Instagram management</a>
          <a href="/services/ad-films">Promo videos</a>
          <a href="/services/wedding-photography">Weddings</a>
          <a href="/services">All services</a>
        </nav>
        <nav className="s-foot__col" aria-label="Studio">
          <h3>Studio</h3>
          <a href="/pricing">Pricing</a>
          <a href="/work">Work</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <nav className="s-foot__col" aria-label="Follow">
          <h3>Follow</h3>
          {site.social.instagram && <a href={site.social.instagram} rel="noopener" target="_blank">Instagram</a>}
          {site.social.youtube && <a href={site.social.youtube} rel="noopener" target="_blank">YouTube</a>}
          {site.social.facebook && <a href={site.social.facebook} rel="noopener" target="_blank">Facebook</a>}
          <a href={site.address.mapsUrl} rel="noopener" target="_blank">Directions</a>
        </nav>
      </div>
      <div className="s-wrap s-foot__legal">
        <span>© 2026 {site.name}</span>
        <span>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/credits">Credits</a>
        </span>
      </div>
    </footer>
  );
}
