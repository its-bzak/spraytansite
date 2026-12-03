import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  faqClosing,
  faqGroups,
  faqIntro,
  thingsToRemember,
  type FaqAnswer,
} from "@/content/faq";
import { videoContent } from "@/content/video";
import { buildMetadata } from "@/lib/metadata";
import { Accordion } from "@/components/ui/Accordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { KitComingSoon } from "@/components/sections/KitComingSoon";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, buttonStyles } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildMetadata({
  title: "FAQ & Info",
  description:
    "Spray tan FAQs from Jenna: how to prepare, what to expect at your appointment, rinse times, aftercare tips to make your tan last, pricing and booking.",
  path: "/faq",
});

function renderAnswer(answer: FaqAnswer): ReactNode {
  if (typeof answer === "string") return <p>{answer}</p>;
  return (
    <div className="space-y-3">
      {answer.lead && <p>{answer.lead}</p>}
      <ul className="list-disc space-y-1 pl-6">
        {answer.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {answer.note && <p>{answer.note}</p>}
    </div>
  );
}

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ & Info"
        title="Frequently asked questions"
        lead={faqIntro}
      >
        <nav aria-label="FAQ topics">
          <ul className="flex flex-wrap gap-3">
            {faqGroups.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className={buttonStyles("secondary", "sm")}>
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Section>
        <div className="max-w-3xl space-y-16">
          {faqGroups.map(({ id, title, items }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="scroll-mt-24"
            >
              <SectionHeading id={`${id}-heading`} title={title} />
              <div className="mt-8">
                <Accordion
                  items={items.map(({ question, answer }) => ({
                    question,
                    answer: renderAnswer(answer),
                  }))}
                />
              </div>
            </section>
          ))}
          <p>
            <ButtonLink href="/contact" variant="secondary">
              Contact Jenna
            </ButtonLink>
          </p>
        </div>
      </Section>

      <Section tone="soft" labelledBy="remember-heading">
        <SectionHeading id="remember-heading" title="A few things to remember" />
        <ul className="mt-8 max-w-3xl list-disc space-y-3 pl-6 text-lg leading-relaxed">
          {thingsToRemember.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-10 max-w-3xl text-xl font-semibold tracking-tight">
          {faqClosing}
        </p>
      </Section>

      <Section labelledBy="kit-heading">
        <SectionHeading
          id="kit-heading"
          eyebrow="Coming soon"
          title={videoContent.tagline}
          description={videoContent.description}
        />
        <KitComingSoon className="mt-6" />
      </Section>

      <CtaBanner />
    </>
  );
}
