import { whatsappLink } from "@/lib/site";

/** The phone's action bar: the kit shows it once the hero's buttons have scrolled away. */
export default function ActionBar({ book = "/contact#book" }: { book?: string }) {
  const wa = whatsappLink();
  return (
    <nav className="actionbar" aria-label="Quick actions">
      {wa && (
        <a className="btn btn--secondary btn--wa" href={wa} rel="noopener" target="_blank">
          <img src="/assets/icons/whatsapp.svg" alt="" width="18" height="18" />
          WhatsApp
        </a>
      )}
      <a className="btn btn--primary" href={book}>Book a shoot</a>
    </nav>
  );
}
