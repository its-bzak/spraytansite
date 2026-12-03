/**
 * The at-home spray tan kit and its video tutorial, in Jenna's words. Until
 * checkout is set up (every variable in .env.example), /video shows the
 * coming-soon note instead of the paywall. The price is not stored here: it
 * is read live from the Stripe Price.
 *
 * MISSING before launch: what's in the kit, how it's personalized, shipping,
 * the refund policy and the video itself. See CONTENT-CHECKLIST.md.
 */
export const videoContent = {
  title: "At-home spray tan kit",
  /** Jenna's headline for the kit's coming-soon teasers (Services, FAQ). */
  tagline: "Tan at home like a pro",
  description:
    "A personalized at-home spray tan kit with an in-depth video tutorial on how to spray tan yourself.",
  comingSoon:
    "Stay tuned to @spraytanbyjenna on Instagram or check back here for when it goes live!",
};
