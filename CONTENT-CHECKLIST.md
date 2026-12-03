# Content checklist: Spray Tan By Jenna

What's left before the site goes live, and what comes after. Nothing on the site was made up. Anything Jenna hasn't supplied yet is left off the site until it arrives, instead of showing a placeholder.

The launch is deliberately lean: a finished site that brings in clients and books them through GlossGenius, plus her email on her own domain. The at-home kit and its paid video are already built into the site but switched off; `/video` shows her "coming soon" note until they're set up (section 5).

Paths are relative to `site/`.

## Supplied

October 2026:
- [x] LA mobile spray tan copy: what's included, formulas and rinse times, retail aftercare products (`content/services.ts`; Home and Services pages)
- [x] At-home kit "coming soon" copy (`content/video.ts`; `/video` and Services)
- [x] Training and consulting copy (`app/training/page.tsx`)
- [x] Instagram handle @spraytanbyjenna (`config/site.ts` → `socials`)
- [x] Photos: hero, portrait, portfolio, Services and Training

November 2026:
- [x] "About Jenna" bio (`app/about/page.tsx`)
- [x] FAQ: before, during and after your spray tan, maintaining your glow, and "a few things to remember" (`content/faq.ts`; FAQ page)
- [x] At-home kit headline "Tan at home like a pro" (`content/video.ts`; Services, FAQ and Home)
- [x] Phone (774) 300-7147 and email jenna@spraytanbyjenna.com (`config/site.ts`; Contact page and footer)
- [x] Training area: in-person trainings in LA and surrounding areas, from her bio (`app/training/page.tsx`)
- [x] Stripe, Cloudflare and Resend accounts created, with Ryan invited (Stripe and Resend aren't needed until the kit launches)

Her copy was lightly copyedited: punctuation, hyphenation, "pH", and words her November PDF had run together. No meaning was changed. Where her November copy differs from October, the newer copy is used: rapid rinse is now 1–4 hours (was 1–5), and the FAQ says appointments take about 20–30 minutes.

## 1. Launch: needed from Jenna

- [x] **GlossGenius menu** (December 2026): "LA Mobile Tan" ($225 · 60 min) and the "Prep And Post Spray Hydration" add-on ($15 · 5 min). The site matches it (`content/services.ts`), including her new description, and `npm run check:booking` passes. Her business location stays in MA until she moves (section 3).
- [x] **Photo consent.** Everyone pictured agreed to be published.
- [x] **Cloudflare Workers Paid** subscription ($5 per month), which hosts the website.
- [ ] **Cloudflare access for Ryan.** dash.cloudflare.com → Manage Account → Members → Ryan → Edit → role **Administrator** → Save. If Ryan shows as pending, he accepts the invite email first. Ryan doesn't need billing access.
- [ ] **Turn off DNSSEC (Squarespace).** In the domain's DNS settings at Squarespace, turn DNSSEC off. It must be off, and Ryan must confirm the change has cleared (up to about 24 hours), *before* the nameservers change. Otherwise the website and her email stop working for most people.
- [ ] **Nameservers (Squarespace).** Once Ryan confirms: replace Squarespace's nameservers with the two Cloudflare names Ryan sends, or give Ryan access to do it. Keep the domain registered with auto-renew on.
- [ ] **Email signing key (Google Admin).** Her Google Workspace mailbox, jenna@spraytanbyjenna.com, works, but the domain has no SPF, DKIM or DMARC records, so her email is likely to land in spam. At admin.google.com: Apps → Google Workspace → Gmail → Authenticate email → Generate new record (2048-bit, prefix `google`), and send Ryan the record (or give Ryan admin access). After the nameserver switch, click "Start authentication" on the same page.

## 2. Launch: developer

Hosting is Cloudflare Workers in Jenna's account; see "Deploying (Cloudflare Workers)" in `site/README.md`.

- [ ] **Merge `la-mobile-content` into `main`** through the pull request. Merge before connecting Workers Builds: the old `main` has no Wrangler config, so a build from it fails.
- [ ] **Workers Builds.** Import `its-bzak/spraytansite`, project name `spraytanbyjenna` (must match `wrangler.jsonc`), root directory `site`, production branch `main`, empty build command, deploy command `npm run deploy`, non-production branches `npm run upload`. Build variable `NEXT_PUBLIC_SITE_URL=https://spraytanbyjenna.com`; builds fail without it, so canonical links, social previews, the sitemap and search data can't ship pointing at `http://localhost:3000`. Smoke-test the first deploy on its `*.workers.dev` URL.
- [ ] **Cloudflare zone.** Add spraytanbyjenna.com to Jenna's account (Free zone plan). Today Squarespace DNS has four apex A records for the Squarespace "Private Site" placeholder, a `www` CNAME to `ext-sq.squarespace.com`, MX `smtp.google.com` (priority 1) and a `google-site-verification` TXT record. Before the nameservers change, compare against Squarespace's DNS page and confirm the MX, TXT and any other Google Workspace records were imported, since her email breaks without the MX. Delete the Squarespace A records, the `www` CNAME and any `_domainconnect` record.
- [ ] **Email records** (Google Workspace): SPF at `@` `v=spf1 include:_spf.google.com ~all`; DKIM at `google._domainkey` (Jenna's record); DMARC at `_dmarc` `v=DMARC1; p=none; rua=mailto:jenna@spraytanbyjenna.com`
- [ ] **DNSSEC cleared.** After Jenna turns DNSSEC off, `Resolve-DnsName spraytanbyjenna.com -Type DS` returns no DS record (on 3 December 2026 it still has one, key tag 25174). Only then do the nameservers change.
- [ ] **Cutover.** Nameservers switched at Squarespace; wait until the zone is Active. Worker Custom Domain `spraytanbyjenna.com`. `www` → apex 301 with a Redirect Rule (`www` needs a proxied placeholder record, AAAA `100::`). Always Use HTTPS on.
- [ ] **After cutover.** MX resolves as intended. A test email to and from jenna@ passes SPF, DKIM and DMARC ("Show original" in Gmail). HTTPS works, `www` redirects, and canonical URLs, the sitemap and JSON-LD use `https://spraytanbyjenna.com`. Google's Rich Results Test reads the LocalBusiness data. A social share shows the preview card. `npm run check:booking` passes.
- [ ] Final sweep. No linked page may show a placeholder (the e2e suite checks this). Markers that remain should only cover hidden or unconfirmed content:
      `grep -rn "PLACEHOLDER\|NEEDS_CONFIRMATION\|MISSING\|<Placeholder\|neededLabel" site/app site/components site/config site/content`
- [ ] After launch, Jenna can cancel the Squarespace *website* plan. Keep the domain.
- [ ] Optional, after launch: turn DNSSEC back on through Cloudflare (DNS → Settings → Enable DNSSEC), then add the DS record it shows in Squarespace's DNSSEC settings.

## 3. After launch: get found locally

Local Google search mostly comes from her Google Business Profile and its reviews; the site already has the local business data, page titles and sitemap Google reads.

- [ ] **GlossGenius** (Jenna): set Website to `https://spraytanbyjenna.com`, and change her business location from Easton, MA to LA once she moves. If GlossGenius offers a mobile or "I travel to clients" option, use it so no street address shows.
- [ ] **Search Console** (Ryan): add the spraytanbyjenna.com domain property (the existing TXT record may already verify it) and submit `https://spraytanbyjenna.com/sitemap.xml`.
- [ ] **Google Business Profile** (Jenna, with Ryan's help): a service-area business with the address hidden.
  - Name exactly "Spray Tan By Jenna", and the most specific spray tan category Google offers
  - Service areas: LA and the nearby cities she covers
  - Phone (774) 300-7147, website https://spraytanbyjenna.com, appointment link: her GlossGenius booking page
  - Hours and photos, then complete Google's verification
- [ ] **Reviews.** Ask happy clients to review her on Google. They're the biggest local ranking factor.
- [ ] **On the site, once the profile is live** (Ryan):
  - Add the profile link to `socials` and `googleReviewsUrl` in `config/site.ts`, for "Read all reviews on Google"
  - Add a few reviews Jenna chooses, word for word, each with the reviewer's permission and how they'd like to be credited (e.g. "Sarah M."), to `content/reviews.ts`. The Reviews section then appears on Home and About, and backs up "5-star rated across all platforms" on About.
  - Her hours (`config/site.ts` → `hours`) and the parts of LA she covers, with any travel fee
- [ ] Optional: Cloudflare Web Analytics (free, no cookies; a dashboard switch, no code)

## 4. Nice to confirm (not blocking)

The site goes live with the current values. Change any of these whenever Jenna says.

| Item | Current value on the site | Goes in |
|---|---|---|
| Booking link | https://jennacrossley.glossgenius.com/services | `config/site.ts` → `bookingUrl` |
| Appointment length | The FAQ says about 20–30 minutes; the LA Mobile Tan card shows the 60-minute GlossGenius booking slot. OK that they differ (setup and pack-down)? | `content/faq.ts`, GlossGenius |
| Sprays included vs the add-on | Following her LA Mobile Tan description, every appointment includes "a skin-prepping and hydrating spray", and the $15 add-on adds both the pH prep spray and the setting spray. Her October copy listed both sprays as included. Is that the right split? | `content/services.ts` → `included`, GlossGenius |
| Tan care product | "A full-size professional tan care product" is now listed as included, from her LA Mobile Tan description | `content/services.ts` → `included` |
| Clear formula rinse time | 1–5 hours (October copy; the new FAQ only lists regular and rapid) | `content/services.ts` → `formulas` |
| FAQ voice | Her FAQ says "we"; the rest of the site says "I" or "Jenna". Kept as written. | `content/faq.ts` |
| "Proudly 5-star rated across all platforms" | Published as written on About | `app/about/page.tsx` |
| Instagram profile | https://www.instagram.com/spraytanbyjenna/ (couldn't be checked automatically) | `config/site.ts` → `socials` |

Also whenever she has them:
- [ ] More FAQ answers. These are her policies, so they haven't been drafted: cancellation, late and no-show policy; deposits or payment; mobile appointment requirements (space, setup, etc.) (`content/faq.ts`)
- [ ] How people should request the 15-minute training call. Phone and email are on the Contact page, so "Ask about training" already works; a free GlossGenius "training call" service is optional.
- [ ] OK to mention that trainees receive a certificate of completion? Her training photo shows one. (`app/training/page.tsx`)
- [ ] Optional: specific certifications or years of experience for About. Her bio mentions "professional training"; details are only published if she wants them.
- [ ] Logo, SVG preferred. Until then the site uses a text wordmark and a temporary "J" favicon (`app/icon.tsx`).
- [ ] Approve the baby pink (`#f8d7e2`) or supply the exact colour (`app/globals.css`)
- [ ] Photos: her recent salon training (Training page), and LA work as it builds up. Web copies go in `public/`, full-size originals in `client-originals/` (git ignores it); see "Adding photos" in `site/README.md`.

## 5. Later: at-home kit and paid video

Already built and switched off. When Jenna is ready, this is the whole list.

**Decisions** (these set the developer work, so they come first):
- [ ] What goes on sale first: the video only, or the physical kit with the video? Checkout currently sells video access only. A physical kit needs Stripe shipping-address collection, shipping rates, a way to collect personalization details, and new wording for the purchase email (`lib/email.ts`).
- [ ] Price (set in Stripe, which the site reads, so it can change without a code change)
- [ ] Refund policy for the video and, if sold, the kit
- [ ] The page promises "One payment, lifetime access". OK to promise? It holds only while her Cloudflare Stream subscription stays active.
- [ ] One video or several? The site supports one.
- [ ] The video's title. The purchase email reuses the kit's title today, so it reads "Watch At-home spray tan kit".
- [ ] How the charge should appear on card statements (up to 22 characters, e.g. SPRAYTANBYJENNA)

**Content:**
- [ ] The final edited video file: MP4 or MOV, 1080p or better, sent as a Google Drive, Dropbox or WeTransfer link. It's uploaded to Cloudflare Stream, not to the site.
- [ ] OK to use auto-generated captions, which she proofreads? The site meets WCAG 2.1 AA, which requires captions on prerecorded video.
- [ ] If the kit is sold: what's in it, how it's personalized, and shipping cost and regions
- [ ] Approve the purchase email wording (`lib/email.ts`)
- [ ] The tans she has done on herself, for the kit page

**Legal** (`app/terms/page.tsx`, `app/privacy/page.tsx`). Required before anything goes on sale: Stripe looks for them when verifying her account, California law (CalOPPA) requires a posted privacy policy once the site collects emails or payments, and the checkout links to the Terms page. Until then both pages are unlinked, kept out of search and out of the sitemap.
- [ ] Terms of sale and use, including refunds. Her GlossGenius site has a Terms page that may be reusable.
- [ ] Privacy policy covering Stripe payments, the purchase email and the access cookie. Her GlossGenius site has one that may be reusable.
- [ ] Sales tax on the kit and video: a question for her accountant. Stripe Tax can collect it if needed. Selling a physical kit in California likely needs a seller's permit; she may already have one for her retail aftercare sales.
- When the text arrives: add Terms and Privacy back to `secondaryLinks` in `config/site.ts`, and remove `robots: { index: false }` from both pages.

**Accounts** (Jenna; she never needs to send her SSN, bank details or API keys):
- [ ] **Stripe:** complete business verification (legal name, sole proprietor or LLC, SSN or EIN, date of birth, address, payout bank account). Add public details (support email and phone, statement descriptor) and branding (logo, colour). Activate once the legal pages are live: Stripe checks the site for terms, a refund policy, a privacy policy, contact details and a clear product and price.
- [ ] **Cloudflare Stream:** subscribe ($5 per 1,000 minutes stored, prepaid, plus $1 per 1,000 minutes watched)

**Developer setup** (all env vars are listed in `site/.env.example`):
- [ ] Terms and Privacy are live
- [ ] Stripe: create the Product and a one-time Price (`STRIPE_VIDEO_PRICE_ID`). Use a restricted key (Checkout Sessions write; Prices, PaymentIntents and Charges read) instead of the full secret key.
- [ ] Stripe webhook: `https://spraytanbyjenna.com/api/stripe/webhook`, events `checkout.session.completed` and `checkout.session.async_payment_succeeded`
- [ ] Cloudflare Stream: upload the video, set `requireSignedURLs: true` and `allowedOrigins` to `spraytanbyjenna.com`, generate captions, create a signing key
- [ ] Resend: verify the domain by DNS (DKIM and `send` MX/SPF records), create a sending-only API key and set `EMAIL_FROM`
- [ ] Code: a reply-to on the purchase email (`lib/email.ts`, from `siteConfig.email`); a separate video title for the email (`content/video.ts`); handle `checkout.session.async_payment_succeeded` in the webhook, so delayed payment methods such as ACH still send the email. If the kit is sold, the checkout changes listed under Decisions.
- [ ] Cloudflare WAF rate-limiting rule on POST requests to `/video`, so "Email my link" can't be used to spam a buyer
- [ ] Set the paid video variables as runtime secrets on the Worker and redeploy (variable changes only apply to new deployments)
- [ ] Test locally on the Workers runtime first: `npm run preview` with secrets in `.dev.vars`, and `stripe listen --forward-to localhost:8787/api/stripe/webhook`
- [ ] Test the full purchase in Stripe test mode on the live domain before switching to live keys. Then make one real purchase, refund it, and check that access is removed.
