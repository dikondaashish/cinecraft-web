import type { PhotoId } from "./photos";

/**
 * Every price below is a LAUNCH price for the studio's first two months, for the owner to confirm
 * before launch (see README, "Before you go live"). They are written as numbers so the pricing page,
 * the service pages and the schema all print the same figure.
 */
export type Package = {
  name: string;
  /** One line on what is in it. */
  detail: string;
  price: number;
  /** "a day", "a month", "a product" … printed after the price. */
  unit?: string;
};

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  /** Which list it sits in: brands and creators, the way we shoot, or families and celebrations. */
  group: "brands" | "styles" | "families";
  /** Short name for menus and lists. */
  name: string;
  /** One grey line in the nav menu, 30 characters at most. */
  menuLine: string;
  /** Line in the services list on the home page. */
  listLine: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  from: number;
  fromUnit?: string;
  hero: PhotoId;
  heroAlt: string;
  /** What a booking includes, as rows. */
  includes: { name: string; line: string }[];
  includesPhoto: PhotoId;
  packages: Package[];
  /** Two photographs shown side by side, with the line above them. */
  pair: { heading: string; line: string; photos: [PhotoId, PhotoId] };
  faqs: Faq[];
  /** Search phrases this page is written for (used in keywords meta and checked in copy). */
  keywords: string[];
};

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export const services: Service[] = [
  // ---------------------------------------------------------------- brands and creators
  {
    slug: "instagram-reels",
    group: "brands",
    name: "Instant Instagram reels",
    menuLine: "Shot, edited, sent the same day",
    listLine: "Shot and edited at your event or shop, sent the same day.",
    h1: "Same-day Instagram reels in Warangal",
    metaTitle: "Instagram Reels Shoot in Warangal & Hanmakonda | Same-Day Reels from ₹1,499 | Cinecraft Media",
    metaDescription:
      "Book a reels shoot for your event, shop, brand or birthday in Hanmakonda, Warangal and Kazipet. Edited reels sent on WhatsApp the same day. Launch price from ₹1,499.",
    lead: "A reel maker comes to your event, shop or celebration, shoots on iPhone or camera, and sends the edited reels to your WhatsApp the same day. From ₹1,499.",
    from: 1499,
    fromUnit: "a reel",
    hero: "c-sisters-dance",
    heroAlt: "Two sisters in half-sarees dance outdoors at a family wedding in Telangana",
    includes: [
      { name: "A reel maker at your place", line: "One person who shoots and edits, on iPhone or camera, for the hours you book." },
      { name: "Edited on the spot", line: "Cut to trending audio, with captions and colour, before we leave." },
      { name: "Sent on WhatsApp", line: "Full-quality files ready to post on Instagram, YouTube Shorts and WhatsApp status." },
      { name: "Raw clips on request", line: "Every clip we shot, for your own edits later." },
    ],
    includesPhoto: "f156140521",
    packages: [
      { name: "One reel", detail: "Up to one hour of shooting and one edited reel, sent the same day.", price: 1499 },
      { name: "Half day", detail: "Up to three hours and three edited reels, sent the same day.", price: 3999 },
      { name: "Full day", detail: "Up to eight hours, six edited reels and the raw clips.", price: 7999 },
    ],
    pair: {
      heading: "Made for the phone screen",
      line: "Vertical from the first shot, framed for the faces and the moment, cut short enough to watch twice.",
      photos: ["c-event-dance", "c-saree-portrait"],
    },
    faqs: [
      { q: "How fast do we get the reels?", a: "The same day. Short reels are usually edited at the venue; longer days are sent the same evening on WhatsApp." },
      { q: "Do you shoot on iPhone or camera?", a: "Either. Most reels are shot on iPhone; for low light or a cinematic look we bring a camera and gimbal. Tell us which you prefer." },
      { q: "Can you shoot reels for a birthday or a shop opening?", a: "Yes. Birthdays, haldis, shop openings, college fests, gym and cafe promos: anything that needs reels quickly." },
    ],
    keywords: ["instagram reels shoot Warangal", "reel maker Hanmakonda", "same day reels Warangal", "reels videographer Warangal"],
  },
  {
    slug: "social-media-management",
    group: "brands",
    name: "Instagram management and monthly content",
    menuLine: "Reels and posts every month",
    listLine: "Monthly reels and posts, planned, shot and posted for you.",
    h1: "Instagram management and monthly content in Warangal",
    metaTitle: "Instagram Management & Monthly Content Subscription in Warangal | Cinecraft Media",
    metaDescription:
      "A monthly content subscription for Warangal and Hanmakonda businesses: reels, posts, captions and posting on your Instagram. Launch price from ₹9,999 a month.",
    lead: "A monthly plan for your business: we plan the month, shoot the reels and posts, write the captions and post them on your Instagram. From ₹9,999 a month.",
    from: 9999,
    fromUnit: "a month",
    hero: "c-promo-host",
    heroAlt: "A presenter speaks to camera outside an office in Hanmakonda for a business promo reel",
    includes: [
      { name: "A content plan", line: "Ideas for the month, sent to you to approve before we shoot." },
      { name: "Monthly shoot days", line: "We come to your shop, clinic or office and shoot the month in one or two visits." },
      { name: "Reels and posts", line: "Edited reels, designed posts and stories, with captions and hashtags." },
      { name: "Posting and a report", line: "We post on your Instagram and send a short report of reach and followers each month." },
    ],
    includesPhoto: "f39702528",
    packages: [
      { name: "Starter", detail: "8 reels and 12 posts a month, planned, shot and posted.", price: 9999, unit: "a month" },
      { name: "Growth", detail: "15 reels, 20 posts and stories, plus ads set up for one offer.", price: 17999, unit: "a month" },
    ],
    pair: {
      heading: "Your shop on every feed",
      line: "Products, people and offers, shot in your own place so customers recognise it when they walk in.",
      photos: ["f142628067", "f128048523"],
    },
    faqs: [
      { q: "What does Instagram management include?", a: "Planning, shooting, editing, captions, posting and a monthly report. Ads budget, if you run ads, is paid by you directly to Meta." },
      { q: "Is there a minimum term?", a: "Three months gives the account time to grow; after that it runs month to month." },
      { q: "Do we approve posts before they go live?", a: "Yes. We send the month's plan and every reel on WhatsApp for your okay before posting." },
    ],
    keywords: ["instagram management Warangal", "social media management Hanmakonda", "monthly content subscription Warangal", "digital marketing agency Warangal"],
  },
  {
    slug: "ad-films",
    group: "brands",
    name: "Business promo videos",
    menuLine: "Promos, launches and ad films",
    listLine: "Promo videos and ad films for shops, clinics and brands.",
    h1: "Business promo videos and ad films in Warangal",
    metaTitle: "Business Promotional Videos & Ad Films in Warangal | Cinecraft Media",
    metaDescription:
      "Promotional videos and ad films for Warangal and Hanmakonda businesses: script, shoot, edit and colour, for Instagram, YouTube and WhatsApp. Launch price from ₹9,999.",
    lead: "A short film that shows what your business does, written with you, shot in your place and cut for Instagram, YouTube and WhatsApp. From ₹9,999.",
    from: 9999,
    hero: "f25511081",
    heroAlt: "A cinema camera with a wide lens, rigged for a promo shoot",
    includes: [
      { name: "Script and plan", line: "What to say, who says it and where, agreed with you before the shoot." },
      { name: "The shoot", line: "Camera, lights, sound and a presenter or your own team on camera." },
      { name: "Edit, music and colour", line: "Graphics, subtitles in Telugu or English, and licensed music." },
      { name: "Every size", line: "Vertical for reels and stories, wide for YouTube and screens." },
    ],
    includesPhoto: "f39702537",
    packages: [
      { name: "Promo video", detail: "A 30 to 60 second promo, one location, presenter or voice-over.", price: 9999 },
      { name: "Ad film", detail: "Script, actors and two locations, cut in three lengths.", price: 24999 },
    ],
    pair: {
      heading: "Made for local customers",
      line: "Telugu or English, your own staff or a presenter, in the shop people already know.",
      photos: ["f156140521", "f39702528"],
    },
    faqs: [
      { q: "How long does a promo video take?", a: "Most are shot in half a day and delivered within a few days; the date is on your quote." },
      { q: "Can the video be in Telugu?", a: "Yes. Voice-over, presenter and subtitles in Telugu, English or both." },
    ],
    keywords: ["business promo video Warangal", "ad film makers Warangal", "promotional video Hanmakonda", "corporate video Warangal"],
  },
  {
    slug: "product-photography",
    group: "brands",
    name: "Product photos and videos",
    menuLine: "Catalogue, Amazon and reels",
    listLine: "Catalogue photos on white and product reels.",
    h1: "Product photography and product videos in Warangal",
    metaTitle: "Product Photography & Product Video Shoot in Warangal | Cinecraft Media",
    metaDescription:
      "Product photos on white for Amazon, Flipkart and Meesho, styled shots and product reels for jewellers, sweet shops and brands in Warangal. Launch price from ₹399 a product.",
    lead: "Clean photos on white for marketplaces, styled shots for your page, and short product videos for reels. From ₹399 a product.",
    from: 399,
    fromUnit: "a product",
    hero: "f128048523",
    heroAlt: "Gold earrings and a pendant with green stones on white stands",
    includes: [
      { name: "Catalogue on white", line: "Front, back and detail shots sized for Amazon, Flipkart and Meesho." },
      { name: "Styled shots", line: "Your product with props and colour, for Instagram and your website." },
      { name: "Product videos", line: "A 15 to 30 second turn-around or how-to video for reels and listings." },
    ],
    includesPhoto: "f39702528",
    packages: [
      { name: "Catalogue photos", detail: "Three angles on white, edited. Ten products minimum.", price: 399, unit: "a product" },
      { name: "Product video", detail: "A 15 to 30 second product reel, shot and edited.", price: 2999 },
    ],
    pair: {
      heading: "Gold, food and everything between",
      line: "Jewellery, sweets, pickles, sarees and electronics, lit to show the detail.",
      photos: ["f142628067", "f39702537"],
    },
    faqs: [
      { q: "Do you shoot for Amazon and Flipkart?", a: "Yes, on a white background at the sizes each marketplace asks for." },
      { q: "Do we bring the products to the studio?", a: "Either. Small products come to our studio in Krishnapura; large ones we shoot at your place." },
    ],
    keywords: ["product photography Warangal", "product video shoot Hanmakonda", "ecommerce product photography Warangal", "jewellery photography Warangal"],
  },
  {
    slug: "real-estate",
    group: "brands",
    name: "Real estate photos and videos",
    menuLine: "Flats, villas, plots, ventures",
    listLine: "Flats, villas, plots and ventures, from the ground and the air.",
    h1: "Real estate photography and videography in Warangal",
    metaTitle: "Real Estate Photography & Video in Warangal | Ventures, Plots, Flats | Cinecraft Media",
    metaDescription:
      "Photos, walkthrough videos and drone video of flats, villas, open plots and ventures in Warangal and Hanmakonda, for brochures, listings and ads. Launch price from ₹7,999.",
    lead: "Bright photos, a walkthrough video and drone shots of your flats, villas, plots or venture, ready for brochures, listings and ads. From ₹7,999.",
    from: 7999,
    hero: "f137543043",
    heroAlt: "A tall residential apartment block under a clear blue sky",
    includes: [
      { name: "Interior and exterior photos", line: "Every room and the building, shot wide and bright." },
      { name: "Walkthrough video", line: "A smooth walk through the home, for YouTube and reels." },
      { name: "Drone shots", line: "The layout, roads and surroundings from above, where flying is allowed." },
      { name: "Edited for ads", line: "Vertical cuts for Instagram and Facebook ads, with price and contact." },
    ],
    includesPhoto: "f74506359",
    packages: [
      { name: "One property", detail: "Photos and a one-minute walkthrough video of a flat or villa.", price: 7999 },
      { name: "Venture or project", detail: "Photos, walkthrough and drone video of a venture or apartment project.", price: 14999 },
    ],
    pair: {
      heading: "From the gate to the sky",
      line: "Roads, parks and plot lines from above; rooms and finishes from the ground.",
      photos: ["f90557417", "f69306462"],
    },
    faqs: [
      { q: "Do you shoot open plots and ventures?", a: "Yes. The drone shows the layout, roads and nearby landmarks, which sells plots far better than photos from the ground." },
      { q: "Can you make videos for our ads?", a: "Yes. We cut vertical versions with the price and your number for Instagram and Facebook ads." },
    ],
    keywords: ["real estate photography Warangal", "real estate video Hanmakonda", "venture drone video Warangal", "property photography Warangal"],
  },
  {
    slug: "corporate-events",
    group: "brands",
    name: "Corporate events",
    menuLine: "Launches, meets and seminars",
    listLine: "Launches, meets, seminars and college events, with same-day reels.",
    h1: "Corporate event photography and video in Warangal",
    metaTitle: "Corporate Event Photography & Videography in Warangal | Cinecraft Media",
    metaDescription:
      "Photos, video and same-day reels for product launches, dealer meets, seminars, award nights and college events in Warangal and Hanmakonda. Launch price from ₹7,999.",
    lead: "Photos, video and same-day reels of your launch, dealer meet, seminar or college event, so you can post while it is still happening. From ₹7,999.",
    from: 7999,
    hero: "c-couple-smile",
    heroAlt: "A full hall of guests watching the stage at an event in Hanmakonda",
    includes: [
      { name: "Stage and speakers", line: "Every speaker, award and handshake, from the stage and the floor." },
      { name: "Same-day reels", line: "A highlight reel sent during or right after the event, for your page." },
      { name: "Event film", line: "A two to three minute film of the day, with interviews if you want them." },
      { name: "Photo gallery", line: "Edited photos in a shareable gallery link." },
    ],
    includesPhoto: "f25511081",
    packages: [
      { name: "Half day", detail: "Up to four hours: photos, video and one same-day reel.", price: 7999 },
      { name: "Full day", detail: "Up to eight hours: photos, an event film and three reels.", price: 13999 },
    ],
    pair: {
      heading: "The room and the people in it",
      line: "Wide shots of the crowd, close ones of the speakers, and the moments in between.",
      photos: ["c-event-dance", "f156140521"],
    },
    faqs: [
      { q: "Can you post reels during the event?", a: "Yes. With a same-day reel booked, the first reel reaches you while the event is still on." },
      { q: "Do you cover college fests?", a: "Yes, fests, graduation days and annual days across Warangal and Hanmakonda." },
    ],
    keywords: ["corporate event photography Warangal", "event videography Hanmakonda", "college fest photographer Warangal"],
  },
  {
    slug: "influencer-content",
    group: "brands",
    name: "Influencer content creation",
    menuLine: "Reels for creators",
    listLine: "Reels and photos for creators, shot and edited to your style.",
    h1: "Content creation for influencers in Warangal",
    metaTitle: "Influencer Content Creation & Reels Shoot in Warangal | Cinecraft Media",
    metaDescription:
      "Reels, photos and brand collaborations shot and edited for Instagram and YouTube creators in Warangal and Hanmakonda. Launch price from ₹2,999 a session.",
    lead: "A camera person and editor for your channel: reel ideas, the shoot and the edit, in your style, for your next post or brand collaboration. From ₹2,999.",
    from: 2999,
    fromUnit: "a session",
    hero: "c-saree-portrait",
    heroAlt: "A woman in a purple silk saree smiles for a portrait reel outdoors",
    includes: [
      { name: "Reel ideas", line: "Trends and formats that suit your page, agreed before the shoot." },
      { name: "The shoot", line: "On iPhone or camera, with outfit changes and two or three locations." },
      { name: "Edit in your style", line: "Your colour, fonts and pace, so every reel looks like your page." },
    ],
    includesPhoto: "f137956975",
    packages: [
      { name: "One session", detail: "Two hours, three edited reels and ten photos.", price: 2999 },
      { name: "Monthly creator plan", detail: "Four sessions and twelve reels a month.", price: 10999, unit: "a month" },
    ],
    pair: {
      heading: "Your look, every post",
      line: "Saree days, dance reels, couple trends and brand shoots, edited to sit together on your grid.",
      photos: ["c-sisters-dance", "c-couple-outdoor"],
    },
    faqs: [
      { q: "Can you shoot brand collaborations?", a: "Yes. Tell us the brand's brief and we plan the shots and the edit around it." },
      { q: "Do we own the videos?", a: "Yes. The edited reels and photos are yours to post anywhere." },
    ],
    keywords: ["influencer content creation Warangal", "reels shoot for influencers Hanmakonda", "content creator videographer Warangal"],
  },
  // ---------------------------------------------------------------- how we shoot
  {
    slug: "iphone-shoots",
    group: "styles",
    name: "iPhone and smartphone shoots",
    menuLine: "Shot on iPhone, fast and light",
    listLine: "Shot on iPhone: quick, natural and ready to post.",
    h1: "iPhone shoots in Warangal and Hanmakonda",
    metaTitle: "iPhone Photo & Video Shoot in Warangal | Smartphone Shoots | Cinecraft Media",
    metaDescription:
      "Photo and video shoots on the latest iPhone for reels, birthdays, cafes and small brands in Warangal and Hanmakonda. Quick, natural, ready to post. Launch price from ₹1,299.",
    lead: "A quick, natural shoot on the latest iPhone: no big camera in the room, and photos and reels ready to post the same day. From ₹1,299.",
    from: 1299,
    hero: "f137956975",
    heroAlt: "The three-lens back camera of an iPhone Pro, close up",
    includes: [
      { name: "Latest iPhone", line: "Shot in 4K with a gimbal and a small light when the room needs it." },
      { name: "Edited photos", line: "Ten or more colour-corrected photos per hour." },
      { name: "A reel", line: "One edited reel per hour, sent the same day." },
    ],
    includesPhoto: "c-sisters-dance",
    packages: [
      { name: "One hour", detail: "Ten edited photos and one reel, sent the same day.", price: 1299 },
      { name: "Half day", detail: "Up to three hours, thirty photos and three reels.", price: 3499 },
    ],
    pair: {
      heading: "Light enough for any room",
      line: "Small homes, busy shops and crowded functions, where a big camera gets in the way.",
      photos: ["c-saree-portrait", "c-couple-outdoor"],
    },
    faqs: [
      { q: "Is an iPhone shoot good enough?", a: "For reels, stories and social posts, yes: it is what most of Instagram is shot on. For weddings and print albums we recommend a camera shoot." },
      { q: "Which iPhone do you use?", a: "A current iPhone Pro, shooting 4K video, with a gimbal and a small light." },
    ],
    keywords: ["iphone shoot Warangal", "smartphone videography Hanmakonda", "iphone photographer Warangal"],
  },
  {
    slug: "camera-shoots",
    group: "styles",
    name: "Professional camera shoots",
    menuLine: "Cinema camera, lights, gimbal",
    listLine: "Professional photography and videography on cinema cameras.",
    h1: "Professional photography and videography in Warangal",
    metaTitle: "Professional Photographer & Videographer in Warangal | Camera Shoots | Cinecraft Media",
    metaDescription:
      "Professional photography and videography on mirrorless and cinema cameras, with lights and gimbals, for any occasion or business in Warangal and Hanmakonda. Launch price from ₹4,999.",
    lead: "Mirrorless and cinema cameras, lenses, lights and a gimbal, for photos and films that hold up on a big screen or in print. From ₹4,999.",
    from: 4999,
    hero: "f25511081",
    heroAlt: "A cinema camera with a wide lens, rigged for a shoot",
    includes: [
      { name: "Photographer and videographer", line: "One or both, for the hours you book." },
      { name: "Cinema look", line: "Shallow focus, smooth gimbal moves and colour grading." },
      { name: "Edited photos and film", line: "A gallery of edited photos and a highlight film." },
    ],
    includesPhoto: "f156140521",
    packages: [
      { name: "Two hours", detail: "Photos and video, a gallery and a one-minute film.", price: 4999 },
      { name: "Full day", detail: "Up to eight hours, a gallery and a three-minute film.", price: 11999 },
    ],
    pair: {
      heading: "Detail you can print",
      line: "Rings, rituals and faces, sharp enough for an album and a big screen.",
      photos: ["c-garlands", "c-blessing"],
    },
    faqs: [
      { q: "Should we pick iPhone or camera?", a: "iPhone for quick reels and posts; camera for weddings, albums, ads and anything shown on a big screen." },
    ],
    keywords: ["professional photographer Warangal", "videographer Hanmakonda", "photography and videography Warangal"],
  },
  {
    slug: "drone-shoots",
    group: "styles",
    name: "Drone shoots",
    menuLine: "Weddings, ventures, events",
    listLine: "Aerial photos and video, flown where the rules allow.",
    h1: "Drone shoots in Warangal",
    metaTitle: "Drone Shoot in Warangal & Hanmakonda | Weddings, Ventures, Events | Cinecraft Media",
    metaDescription:
      "Drone photography and video for weddings, real estate ventures, schools and events in Warangal district, flown where the airspace rules allow. Launch price from ₹4,999.",
    lead: "Aerial photographs and video of weddings, venues, ventures and campuses, flown where the rules allow and cut into your film or delivered on their own. From ₹4,999.",
    from: 4999,
    fromUnit: "a session",
    hero: "f69306462",
    heroAlt: "A white camera drone in flight against a pale blue sky",
    includes: [
      { name: "Flight check", line: "We check the airspace and the venue's permission before the day." },
      { name: "Aerial photographs", line: "High-resolution stills of the venue, the plot or the event." },
      { name: "Aerial video", line: "Smooth passes and reveals, graded to match the ground footage." },
    ],
    includesPhoto: "f21591391",
    packages: [
      { name: "Add to a booking", detail: "Drone coverage added to a wedding or event shoot.", price: 4999, unit: "a day" },
      { name: "Venture or campus", detail: "Aerial photos and a one-minute video of a plot, project or campus.", price: 9999 },
    ],
    pair: {
      heading: "From above the crowd",
      line: "The venue, the procession and the layout in one frame, then back down for the details.",
      photos: ["f90557417", "f74506359"],
    },
    faqs: [
      { q: "Can you fly a drone anywhere?", a: "No. Some areas near airports, temples and government sites are restricted. We check the airspace and permissions before every booking." },
      { q: "Can we book only the drone?", a: "Yes, for real estate, schools and venues. For weddings it is usually added to a photo and video booking." },
    ],
    keywords: ["drone shoot Warangal", "drone photography Hanmakonda", "real estate drone video Warangal"],
  },
  // ---------------------------------------------------------------- families and celebrations
  {
    slug: "wedding-photography",
    group: "families",
    name: "Wedding photos and films",
    menuLine: "Pelli, haldi and reception",
    listLine: "Candid photos, a film and a same-day teaser reel.",
    h1: "Wedding photographers in Warangal",
    metaTitle: "Wedding Photographers in Warangal & Hanmakonda | Cinecraft Media",
    metaDescription:
      "Candid wedding photography, wedding films and same-day teaser reels for pelli, haldi, sangeet and reception across Warangal district. Launch price from ₹24,999 a day.",
    lead: "Candid and traditional photographs, a wedding film and a teaser reel on the day, for every function from the haldi to the reception. From ₹24,999 a day.",
    from: 24999,
    fromUnit: "a day",
    hero: "c-couple-garlands",
    heroAlt: "A Telugu bride and groom in garlands, smiling after the wedding ritual",
    includes: [
      { name: "Candid and traditional photographs", line: "Every ritual and every family group, edited and colour-corrected." },
      { name: "Wedding film", line: "A highlight film of the day cut to music, plus the full-length video." },
      { name: "Same-day teaser reel", line: "A vertical reel for Instagram and WhatsApp, sent before the guests leave." },
      { name: "Online gallery and album", line: "A private gallery link for the family and a printed album to choose from it." },
    ],
    includesPhoto: "f73647402",
    packages: [
      { name: "One function", detail: "One photographer and one videographer for one day, photos and a highlight film.", price: 24999, unit: "a day" },
      { name: "Wedding, three functions", detail: "Haldi, pelli and reception: photos, film, teaser reel and an album.", price: 64999 },
      { name: "Wedding with pre-wedding", detail: "Three functions, a pre-wedding shoot, drone and two albums.", price: 99999 },
    ],
    pair: {
      heading: "Rituals, close up",
      line: "We stay near the mandapam for the jeelakarra bellam, the talambralu and the mangalsutra, and step back for the family.",
      photos: ["c-blessing", "c-kanyadanam"],
    },
    faqs: [
      { q: "How much does a wedding shoot cost in Warangal?", a: "At our launch prices, one function with a photographer and a videographer starts at ₹24,999. A three-function wedding with an album starts at ₹64,999." },
      { q: "Will we get the raw photographs?", a: "Yes. You get every usable photograph in the online gallery, plus the edited selection for the album." },
      { q: "Do you travel outside Hanmakonda?", a: "Yes, across Warangal district, Karimnagar, Khammam and Hyderabad. Travel and stay outside the district are added to the quote." },
    ],
    keywords: ["wedding photographers in Warangal", "wedding photographers Hanmakonda", "candid photographer Warangal", "pelli photographers", "wedding videography Warangal"],
  },
  {
    slug: "pre-wedding-shoots",
    group: "families",
    name: "Pre-wedding shoots",
    menuLine: "Temples, lakes and the fort",
    listLine: "Thousand Pillar Temple, Bhadrakali Lake, Laknavaram.",
    h1: "Pre-wedding shoots in Warangal",
    metaTitle: "Pre-Wedding Shoot in Warangal | Thousand Pillar Temple, Laknavaram | Cinecraft Media",
    metaDescription:
      "Pre-wedding photo and video shoots at the Thousand Pillar Temple, Warangal Fort, Bhadrakali Lake, Ramappa and Laknavaram. Launch price from ₹12,999.",
    lead: "Photos and a short film at the places Warangal is known for: the Thousand Pillar Temple, Warangal Fort, Bhadrakali Lake, Ramappa and Laknavaram. From ₹12,999.",
    from: 12999,
    hero: "c-couple-outdoor",
    heroAlt: "A young couple walk hand in hand outdoors for their pre-wedding reel",
    includes: [
      { name: "A location plan", line: "We pick the spots, the time of day for the light, and check permissions." },
      { name: "Edited photographs", line: "Colour-graded photographs from every location, in a private gallery." },
      { name: "A short film", line: "A one to three minute film to share before the wedding." },
      { name: "Save-the-date reel", line: "A vertical reel cut for Instagram and WhatsApp invitations." },
    ],
    includesPhoto: "f182866212",
    packages: [
      { name: "Half day, one location", detail: "Photographs and a one-minute reel.", price: 12999 },
      { name: "Full day, two locations", detail: "Photographs, a three-minute film and a save-the-date reel.", price: 21999 },
      { name: "Two days, outstation", detail: "Ramappa, Laknavaram or Pakhal over two days, with drone.", price: 39999 },
    ],
    pair: {
      heading: "Warangal's own backdrops",
      line: "Kakatiya stone, lake water at sunset and the fort's gateways: all within an hour of the studio.",
      photos: ["f161437875", "f21591391"],
    },
    faqs: [
      { q: "Where can we do a pre-wedding shoot near Warangal?", a: "The Thousand Pillar Temple, Warangal Fort, Bhadrakali Lake, Ramappa Temple, Laknavaram Lake and Pakhal Lake are the usual choices. We help with timings and permissions." },
      { q: "How long does a pre-wedding shoot take?", a: "A half day covers one location; a full day covers two with a change of clothes." },
    ],
    keywords: ["pre wedding shoot Warangal", "pre wedding shoot Thousand Pillar Temple", "pre wedding photoshoot Hanmakonda", "Laknavaram pre wedding shoot"],
  },
  {
    slug: "event-photography",
    group: "families",
    name: "Birthday and anniversary shoots",
    menuLine: "Birthdays and family functions",
    listLine: "Birthdays, anniversaries, half-saree and family functions.",
    h1: "Birthday and anniversary shoots in Warangal",
    metaTitle: "Birthday & Anniversary Photographer in Warangal | Family Functions | Cinecraft Media",
    metaDescription:
      "Photos, video and same-day reels for birthdays, anniversaries, half-saree functions, seemantham and house warmings in Warangal and Hanmakonda. Launch price from ₹4,999.",
    lead: "Birthdays, anniversaries, half-saree functions, seemantham and house warmings: photos, a short film and a reel the same day. From ₹4,999.",
    from: 4999,
    hero: "c-family-stage",
    heroAlt: "Two girls in pattu langa on a flower-decked stage at a family function",
    includes: [
      { name: "Photos of every guest", line: "Stage photos with each family, and the candid moments around them." },
      { name: "A same-day reel", line: "A short reel of the function on WhatsApp before the night ends." },
      { name: "A short film", line: "A two to three minute film of the function for the family." },
    ],
    includesPhoto: "f129199843",
    packages: [
      { name: "Up to three hours", detail: "Photos, a same-day reel and an online gallery.", price: 4999 },
      { name: "Full function", detail: "Photos, video, a short film and two reels.", price: 9999 },
    ],
    pair: {
      heading: "The stage and the crowd",
      line: "Every family on the stage, then the dancing, the food and the children.",
      photos: ["f132249444", "c-event-dance"],
    },
    faqs: [
      { q: "Do you cover half-saree and seemantham functions?", a: "Yes, and house warmings, cradle ceremonies and naming ceremonies." },
      { q: "Can we get just the reels?", a: "Yes. Our instant reels service covers a function with reels only, from ₹1,499." },
    ],
    keywords: ["birthday photographer Warangal", "anniversary photoshoot Hanmakonda", "half saree function photography Warangal", "event photographer Warangal"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const groups: { key: Service["group"]; heading: string; line: string }[] = [
  { key: "brands", heading: "For brands and creators", line: "Reels, monthly Instagram content, promos, products, property and events." },
  { key: "styles", heading: "How we shoot", line: "iPhone for speed, cinema cameras for the big screen, a drone for the view." },
  { key: "families", heading: "For families", line: "Weddings, pre-wedding shoots, birthdays and anniversaries." },
];

export const byGroup = (key: Service["group"]) => services.filter((s) => s.group === key);

/** The launch offer: these prices hold for bookings in the studio's first two months. */
export const launchOffer = "Launch prices for our first two months";
