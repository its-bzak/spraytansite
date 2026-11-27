import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { Reviews } from "@/components/sections/Reviews";
import { ButtonLink } from "@/components/ui/Button";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildMetadata({
  title: "About Jenna",
  description:
    "Meet Jenna, a Los Angeles spray tan artist offering custom mobile spray tans for brides, special events, pageants and photoshoots, plus in-person spray tan training.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Meet Jenna"
        lead="I'm a Los Angeles-based spray tan artist serving LA and surrounding areas, specializing in customized, flawless spray tans that leave you feeling confident, radiant, and beautifully bronzed."
      />

      <Section labelledBy="story-heading">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            {/* Jenna's own bio (November 2026), lightly copyedited. Its first
                paragraph is the page lead above. */}
            <SectionHeading id="story-heading" title="About Jenna" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              <p>
                With professional training and hands-on experience, I take
                pride in delivering exceptional results tailored to each
                client&apos;s unique skin tone, preferences, and desired look.
                From bridal tans and special events to professional
                cheerleaders, pageants, photoshoots, and everyday glow-ups, I
                bring attention to detail and a personalized approach to every
                appointment.
              </p>
              <p>
                Proudly 5-star rated across all platforms, my goal is to provide
                not only beautiful, natural-looking results but an elevated
                experience from start to finish.
              </p>
              <p>
                In addition to offering professional spray tanning services,
                I&apos;m excited to offer in-person spray tan trainings in Los
                Angeles and surrounding areas for aspiring and established
                artists looking to learn, grow, and elevate their skills in the
                industry.
              </p>
              <p>
                Whether you&apos;re booking your next glow or ready to start your
                own spray tan journey, I&apos;d love to be part of it!
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/portfolio" variant="secondary">
                See the portfolio
              </ButtonLink>
              <ButtonLink href="/training" variant="secondary">
                Training program
              </ButtonLink>
            </div>
          </div>
          <ImageFrame
            src="/about-portrait.jpeg"
            alt="Jenna seated on a Norvell equipment case holding two airbrush spray guns"
            aspect="aspect-[4/5]"
          />
        </div>
      </Section>

      <Reviews tone="soft" />
      <CtaBanner />
    </>
  );
}
