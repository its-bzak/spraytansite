/**
 * Must match Jenna's GlossGenius menu: `npm run check:booking` compares the
 * names, prices, durations and booking tokens below with her live listing.
 * Matched to her menu as of December 2026; descriptions are her GlossGenius
 * wording.
 */
export type Service = {
  id: string;
  name: string;
  price: string;
  duration: string;
  kind: "mobile" | "add-on";
  description: string;
  /**
   * GlossGenius service token (the `token` field on her public services
   * page). Book Now opens GlossGenius with this service already selected.
   * If the service is deleted and re-created in GlossGenius the token
   * changes; the link then falls back to the unselected service list.
   * `npm run check:booking` reports stale tokens.
   */
  bookingToken?: string;
};

export const services: Service[] = [
  {
    id: "la-mobile-tan",
    name: "LA Mobile Tan",
    price: "$225",
    duration: "60 min",
    kind: "mobile",
    description:
      "Experience a personalized, luxury spray tan in the comfort of your own home with convenient mobile service throughout the Los Angeles area.",
    bookingToken: "1000f-36af7add-3c2e-450a-afe5-a44c8c73de73",
  },
  {
    id: "prep-post-spray-hydration",
    name: "Prep And Post Spray Hydration",
    price: "$15",
    duration: "5 min",
    kind: "add-on",
    description:
      "Elevate your tan with a luxurious combination of both prep and post spray application. Highly recommended for bridal tans, vacation tans, or anyone with dry skin for extra prep and moisture.",
    // No bookingToken: it's added to a tan, so Book Now opens the full
    // service list. `npm run check:booking` matches it by name. Its
    // GlossGenius token, for reference, is
    // 1000f-63f32dbd-b356-420c-a31b-b124dd378e9a.
  },
];

// The lists below are Jenna's own copy (October 2026), lightly copyedited.
// Rapid rinse is 1–4 hours per her November 2026 FAQ, which replaced the
// October "1–5 hours". NEEDS_CONFIRMATION: Clear is still 1–5 hours.
// December 2026: the spray and tan care product lines follow her LA Mobile
// Tan description on GlossGenius (one prepping and hydrating spray included;
// the separate prep and post sprays are the add-on above).

/** What every mobile spray tan includes. */
export const included = [
  "In-depth consultation to choose your custom formula",
  "A skin-prepping and hydrating spray",
  "Full-body spray application with blending and drying techniques",
  "Fragrance additive of your choice: vanilla, pineapple or coconut",
  "A skin-boosting additive: choose from an anti-aging or skin-nourishing concentrate",
  "Finishing powder to eliminate post-spray stickiness",
  "A full-size professional tan care product to help maintain, nourish, and extend the life of your glow",
  "All disposables: hair nets, foot pads and disposable underwear",
];

/** Formulas offered at the consultation, with how long to wait before rinsing. */
export const formulas = [
  { name: "Classic overnight", rinseTime: "8–12 hours" },
  { name: "Rapid rinse", rinseTime: "1–4 hours" },
  { name: "Clear", rinseTime: "1–5 hours" },
];

/** Aftercare products available to buy at the appointment. */
export const retailProducts = [
  "Body lotion",
  "Gradual tan extend lotion",
  "Spray-tan-safe shower gel",
  "Spray-tan-safe SPF 30 sunscreen",
];
