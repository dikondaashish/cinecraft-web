import { site, whatsappLink, telLink, formatPhone } from "@/lib/site";
import { getService } from "@/lib/services";
import type { PhotoId } from "@/lib/photos";
import Img from "./Img";
import { Arrow } from "./Header";

// the footer's services: the five most asked for, then the link to all thirteen
const footerServices = ["instagram-reels", "social-media-management", "ad-films", "wedding-photography", "event-photography"].map((slug) => getService(slug)!);

type Props = {
  /** Where "Book a shoot" goes on this page. */
  book?: string;
  /** A photograph this page has not used above. */
  photo: PhotoId;
  photoAlt: string;
  pos?: string;
  heading?: string;
  line?: string;
};

/** The last screen of every page: the close (close-photo) and the footer (footer-visit). */
export default function Closing({
  book = "/contact#book",
  photo,
  photoAlt,
  pos,
  heading = "Book a shoot anywhere in Warangal district",
  line = "Send the date, the place and what you want shot, on WhatsApp or the form. We reply with a price.",
}: Props) {
  const wa = whatsappLink();
  const tel = telLink();
  return (
    <footer className="footer closing footer--visit" id="contact-footer" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--photo">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">{heading}</h2>
              <p className="t-lead">{line}</p>
            </div>
            <a className="btn btn--primary" href={book}>
              Book a shoot
              <Arrow />
            </a>
          </div>
          <div className="close__media">
            <Img id={photo} alt={photoAlt} sizes="(min-width: 1440px) 1280px, calc(100vw - 48px)" pos={pos} />
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <address className="footer__address">
                {site.address.line1}
                <br />
                {site.address.locality}, {site.address.region} {site.address.postalCode}
              </address>
              <p className="footer__contacts">
                <a className="link" href={site.address.mapsUrl} rel="noopener" target="_blank">Get directions</a>
                {wa && <a className="link" href={wa} rel="noopener" target="_blank">WhatsApp us</a>}
                {tel && <a className="link" href={tel}>Call {formatPhone(site.phone)}</a>}
                {site.email && <a className="link" href={`mailto:${site.email}`}>Email us</a>}
              </p>
            </div>
            <div className="span-3 start-7 footer__col">
              <h3>Services</h3>
              <ul>
                {footerServices.map((sv) => (
                  <li key={sv.slug}><a href={`/services/${sv.slug}`}>{sv.name}</a></li>
                ))}
                <li><a href="/services">Every service</a></li>
              </ul>
            </div>
            <div className="span-3 start-10 footer__col">
              <h3>Studio</h3>
              <ul>
                <li><a href="/pricing">Pricing</a></li>
                <li><a href="/work">Work</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/contact">Contact</a></li>
                <li><a href="/privacy">Privacy</a></li>
                <li><a href="/terms">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>© 2026 {site.name}</span>
            <div className="socials">
              {/* real marks from the skill's icon set (public/assets/icons, credits beside them), in the text colour */}
              {site.social.instagram && (
                <a href={site.social.instagram} rel="noopener" target="_blank" aria-label="Cinecraft Media on Instagram">
                  <img src="/assets/icons/instagram.svg" alt="" width="16" height="16" loading="lazy" />
                </a>
              )}
              {site.social.youtube && (
                <a href={site.social.youtube} rel="noopener" target="_blank" aria-label="Cinecraft Media on YouTube">
                  <img src="/assets/icons/youtube.svg" alt="" width="16" height="16" loading="lazy" />
                </a>
              )}
              {site.social.facebook && (
                <a href={site.social.facebook} rel="noopener" target="_blank" aria-label="Cinecraft Media on Facebook">
                  <img src="/assets/icons/facebook.svg" alt="" width="16" height="16" loading="lazy" />
                </a>
              )}
            </div>
            <a className="credits" href="/credits">Photograph credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
