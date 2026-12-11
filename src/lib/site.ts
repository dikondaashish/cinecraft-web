/**
 * Cinecraft Media: every business fact the site prints comes from this file.
 *
 * Fill in the empty strings before launch. Anything left empty is simply not shown
 * (no WhatsApp button without a number, no social icons without an account), so the
 * site never prints a placeholder.
 */
export const site = {
  name: "Cinecraft Media",
  shortName: "Cinecraft",
  /** The live domain, without a trailing slash. Used for canonical URLs, the sitemap and schema. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cinecraftmedia.in",
  tagline: "Photo and film studio in Hanmakonda",
  /** The line under the logo. */
  motto: "We're there for you",
  description:
    "Wedding photography and films, pre-wedding shoots, Instagram reels, ad films and product shoots from our studio in Krishnapura, Hanmakonda, for Warangal, Hanmakonda and Kazipet.",

  address: {
    line1: "5-10-138, Krishnapura",
    locality: "Hanmakonda",
    district: "Hanumakonda district",
    region: "Telangana",
    regionCode: "TS",
    postalCode: "506001",
    country: "India",
    countryCode: "IN",
    /** Google Maps search for the studio. Replace with your Google Business Profile link once it is verified. */
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("5-10-138 Krishnapura, Hanmakonda, Telangana 506001"),
  },

  /** Phone in international form, digits only, e.g. "919876543210". Empty hides call buttons. */
  phone: process.env.NEXT_PUBLIC_PHONE || "916304123770",
  /** WhatsApp number, digits only with country code. Empty hides every WhatsApp link. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "916304123770",
  /** Public email. Empty hides the email link. */
  email: process.env.NEXT_PUBLIC_EMAIL || "cinecraftmedia007@gmail.com",

  /** Profile URLs. Empty ones are left out of the footer and the schema. */
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "https://www.instagram.com/cinecraft_media1/",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE || "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK || "",
  },

  /** Where the studio travels without a travel charge question. Used on the areas section and in schema. */
  areasServed: [
    "Hanmakonda",
    "Warangal",
    "Kazipet",
    "Jangaon",
    "Karimnagar",
    "Khammam",
    "Mahabubabad",
    "Bhupalpally",
    "Mulugu",
    "Narsampet",
    "Parkal",
    "Hyderabad",
  ],

  /** Neighbourhoods named on the areas section, for people searching by locality. */
  localities: [
    "Krishnapura",
    "Subedari",
    "Hunter Road",
    "Naimnagar",
    "Nakkalagutta",
    "Balasamudram",
    "Vidyaranyapuri",
    "Kishanpura",
    "Madikonda",
    "Hasanparthy",
  ],

  priceRange: "₹₹",
  primaryAction: "Book a shoot",
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`;

export const whatsappLink = (text = "Hi Cinecraft Media, I'd like to book a shoot.") =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : "";

export const telLink = () => (site.phone ? `tel:+${site.phone}` : "");

/** "919876543210" -> "+91 98765 43210" */
export const formatPhone = (digits: string) =>
  digits.length === 12 && digits.startsWith("91")
    ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`
    : `+${digits}`;

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

// the picture WhatsApp and other apps show under a shared link (scripts/build-share.sh makes it)
export const shareImage = {
  url: "/share.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Cinecraft Media: creative reels for brands, creators and events, delivered the same day",
};
