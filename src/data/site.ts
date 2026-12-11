export const SITE = {
  name: "Small Space Sorted",
  tagline: "Small spaces, sorted — renter-friendly organization that actually fits.",
  domain: "smallspacesorted.site",
  url: "https://www.smallspacesorted.site",
  // Pinterest website claim: paste the verification token Pinterest gives
  // in Settings > Claim website (HTML tag method) here, e.g.
  // "a1b2c3d4e5f6...". BaseLayout renders the meta tag only when this is
  // non-empty. Left blank until the token is retrieved from Pinterest —
  // do NOT invent a token.
  pinterestVerification: "b60975026569656e6299bfe9509fd77a",
  // Bing Webmaster Tools verification: meta tag msvalidate.01, from Bing
  // Webmaster Tools (site added 7 Dec 2026 as www.smallspacesorted.site,
  // status "Not verified"). BaseLayout renders it only when non-empty.
  // Do NOT invent a token.
  bingVerification: "E1A6CEC20266C72B5ECEFD9A31FD8C7B",
  // Microsoft Clarity project ID (verified against Clarity desktop
  // Settings > Setup > "Get tracking code" and the snippet the user sent,
  // 7 Dec 2026). BaseLayout renders the Clarity tracking script only
  // when this is non-empty. Do NOT invent an ID.
  clarityProjectId: "zpc132ssob",
  description:
    "Home organization for small spaces: storage picks for US renters — laundry, pantry, closet, bathroom, entryway and bedroom. No drilling, no renovation.",
};

export type HubSlug =
  | "closet"
  | "pantry-kitchen"
  | "laundry"
  | "bathroom"
  | "entryway"
  | "small-bedroom";

export const HUBS: {
  slug: HubSlug;
  name: string;
  short: string;
  tagline: string;
  intro: string;
  // Shorter <title> for hubs whose "Name Organization for Small Spaces"
  // title would render over 60 chars with the site-name suffix.
  // Used by [hub].astro; H1 and on-page copy keep the full name.
  seoTitle?: string;
  image?: string;
  imageAlt?: string;
  // Real pixel dimensions of image (from the file itself). Rendered as
  // width/height attributes so the browser reserves the image's space
  // before it loads — without them the card grows when the image arrives
  // and everything below it shifts (CLS 0.126 on the homepage, Dec 2026).
  imageWidth?: number;
  imageHeight?: number;
}[] = [
  {
    slug: "laundry",
    name: "Laundry",
    short: "Laundry",
    tagline: "A closet, a corner, or a shared laundry room — sorted.",
    intro:
      "Laundry is where small-space living hurts most: one washer, one dryer, no counter, and detergent bottles on the floor. Our laundry system splits the job into four zones — wash, dry, fold, store — and fits each one into whatever space you actually have, with no drilling and nothing a landlord would object to.",
    image: "/images/laundry-room.jpg",
    imageAlt: "A compact laundry and utility room with wire shelving and a red coat",
    imageWidth: 1600,
    imageHeight: 1067,
  },
  {
    slug: "pantry-kitchen",
    name: "Pantry & Kitchen",
    seoTitle: "Pantry & Kitchen Organization",
    short: "Pantry & Kitchen",
    tagline: "A pantry that works, even without a pantry.",
    intro:
      "Most small kitchens have no pantry at all — just a cabinet, a shelf, and a counter that does everything. These guides build a pantry out of what you have: jars that fit your shelves, bins you can pull out with one hand, and a system you can keep up in five minutes a week.",
    image: "/images/kitchen-real.jpg",
    imageAlt: "A real walk-in pantry with uniform clear jars and labelled bins on wooden shelves",
    imageWidth: 1200,
    imageHeight: 1607,
  },
  {
    slug: "closet",
    name: "Closet",
    short: "Closet",
    tagline: "The renter-friendly closet system that actually fits.",
    intro:
      "A small closet fails when everything is hung and nothing is zoned. These guides measure first, then choose: slim hangers for hanging, bins sized to your shelf (use the Bin-Fit Calculator), and a fold-and-store zone for the rest — all removable when you move out.",
    image: "/images/closet-organized.jpg",
    imageAlt: "A tidy closet with folded clothes on a shelf above a row of hangers",
    imageWidth: 1600,
    imageHeight: 1200,
  },
  {
    slug: "bathroom",
    name: "Bathroom",
    short: "Bathroom",
    tagline: "Storage that doesn't need a renovation.",
    intro:
      "Small bathrooms have three usable places: over the toilet, under the sink, and the back of the door. These guides use all three, with no-drill mounting, stackable bins, and baskets that survive steam — and nothing screwed into tile you don't own.",
    image: "/images/bathroom-real.jpg",
    imageAlt: "A small bathroom with wicker baskets on shelves above the toilet",
    imageWidth: 1024,
    imageHeight: 1536,
  },
  {
    slug: "entryway",
    name: "Entryway",
    short: "Entryway",
    tagline: "Shoes, coats and keys in three feet.",
    intro:
      "An entryway in a small home is often just a wall by the door. These guides give every arrival a home — slim shoe storage, renter-friendly hooks, and a keys-and-mail spot — so clutter stops at the door instead of spreading through the apartment.",
    image: "/images/entryway-mudroom.jpg",
    imageAlt: "A bright entryway mudroom with walnut storage modules, a floating bench and open cubbies",
    imageWidth: 1600,
    imageHeight: 1067,
  },
  {
    slug: "small-bedroom",
    name: "Small Bedroom",
    seoTitle: "Small Bedroom Organization",
    short: "Small Bedroom",
    tagline: "Under-bed, closet and wall — every inch working.",
    intro:
      "In a small bedroom the bed takes the floor, so storage has to go under it, behind the door, and up the wall. These guides cover under-bed storage that actually slides, bedside storage for tiny rooms, and cube shelves that fit a bedroom wall without crowding it.",
    image: "/images/small-bedroom.jpg",
    imageAlt: "A bright, compact bedroom with a single bed, wood panelling and a window",
    imageWidth: 1600,
    imageHeight: 1067,
  },
];

export const TOOLS = [
  {
    slug: "bin-fit-calculator",
    name: "Bin-Fit Calculator",
    description:
      "Enter your shelf and bin sizes in inches. See how many bins fit, how they should be laid out, and how much shelf space is wasted — before you buy.",
    url: "/tools/bin-fit-calculator/",
    status: "live" as const,
  },
  {
    slug: "closet-planner",
    name: "Closet Planner",
    description:
      "Hanging vs folding vs bins: enter your closet width and what you own, and see whether it fits — and what to change if it doesn't.",
    url: "/tools/closet-planner/",
    status: "planned" as const,
  },
  {
    slug: "pantry-jar-calculator",
    name: "Pantry Jar Calculator",
    description:
      "How many jars do you need to decant flour, rice and pasta — and will they fit your shelf?",
    url: "/tools/pantry-jar-calculator/",
    status: "planned" as const,
  },
];
