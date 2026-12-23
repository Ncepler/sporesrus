import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import CallButton from "@/components/ui/CallButton";
import FourSteps from "@/components/ui/FourSteps";
import SpaceShowcase from "@/components/ui/SpaceShowcase";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ScrollVideoHero from "@/components/ui/ScrollVideoHero";
import { PHONE_SET, PHONE_TEL, PHONE_DISPLAY } from "@/lib/phone";

export const metadata: Metadata = {
  title: "Mold Inspection & Remediation in NYC and Long Island",
  description:
    "Inspection, remediation, and prevention for homes and businesses. Thorough, straightforward, and built to make sure it doesn't come back.",
  alternates: { canonical: "/" },
};

const COMMITMENTS = [
  "The moisture source is identified, not just the mold.",
  "The work area is sealed before removal.",
  "The space is verified before the job is called done.",
];

export default function HomePage() {
  return (
    <>
      {/* Hero — scroll-scrubbed video, with the pre-video static image/particle hero as the mobile and reduced-motion fallback. */}
      <ScrollVideoHero
        videoSrc="/videos/spores-hero.mp4"
        posterSrc="/videos/spores-hero-poster.jpg"
        fallbackImageSrc="/hero-home2.jpg"
        fallbackImageAlt="A clean, sunlit, finished basement living space after mold remediation — bright walls, warm morning light through a window, no visible damage"
        headline={
          <h1 className="font-display text-h2 font-semibold">
            <span className="block">Mold Doesn&apos;t</span>
            <span className="block">Belong Here.</span>
            <span className="block">Let&apos;s Fix That.</span>
          </h1>
        }
        paragraph={
          <p className="measure text-body-lg">
            Inspection, remediation, and prevention for homes and businesses across NYC and
            Long Island. Thorough, straightforward, and built to make sure it doesn&apos;t come
            back.
          </p>
        }
        ctas={
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <CallButton size="lg" showNumber />
            {/* Tracks the same animated white→ink color as the headline/paragraph
                (which inherit it from copyColRef) instead of the quiet variant's
                hardcoded dark ink, which read as dark-on-dark over the video. */}
            <Button
              href="/mold-remediation"
              variant="quiet"
              className="!text-inherit !decoration-current hover:!text-accent hover:!decoration-accent"
            >
              Learn Our Process
            </Button>
          </div>
        }
      />

      {/* Three commitments — one big statement at a time, revealed line by
          line as the page scrolls past, not three small columns. */}
      <section className="border-y border-line bg-canvas py-24 md:py-32">
        <div className="container-page flex flex-col gap-10 md:gap-14">
          {COMMITMENTS.map((c, i) => (
            <ScrollReveal key={c} delayMs={i * 90}>
              <p className="max-w-4xl font-display text-[clamp(1.75rem,4.2vw,3.25rem)] font-semibold leading-[1.1] text-ink">
                {c}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* The Four Steps — scroll story. */}
      <section className="relative">
        <div className="container-page pt-20">
          <ScrollReveal>
            <h2 className="max-w-2xl font-display text-h2 font-semibold text-ink">
              Worried About Mold? Start With an Inspection.
            </h2>
            <p className="mt-4 measure text-body-lg text-ink-soft">
              Most people don&apos;t call about mold until they&apos;ve already seen it — but by
              then it&apos;s often spread somewhere you can&apos;t see. A proper inspection tells
              you exactly what you&apos;re dealing with, and exactly what it&apos;ll take to fix
              it, before you commit to anything.
            </p>
          </ScrollReveal>
        </div>
        <FourSteps />
      </section>

      {/* Every space is different — interactive house cross-section. */}
      <section className="section bg-canvas">
        <div className="container-page">
          <ScrollReveal>
            <h2 className="max-w-2xl font-display text-h2 font-semibold text-ink">
              Every Space Is Different
            </h2>
            <p className="mt-4 measure text-body-lg text-ink-soft">
              Mold in a basement behaves differently than mold in an attic, a bathroom, or your
              ductwork — different moisture sources, different containment needs, different
              risks if it&apos;s handled wrong. That&apos;s why we treat each one as its own job,
              not a one-size version of &ldquo;mold removal.&rdquo;
            </p>
          </ScrollReveal>

          <div className="mt-12">
            <SpaceShowcase />
          </div>
        </div>
      </section>

      {/* Insurance and health — two full-width rows, huge type, one hairline
          divider between them. No cards, no gray boxes. */}
      <section className="bg-canvas">
        <div className="container-page divide-y divide-line border-y border-line">
          <ScrollReveal>
            <Link
              href="/insurance-claims"
              className="group flex flex-col gap-3 py-12 md:flex-row md:items-end md:justify-between md:gap-8 md:py-16"
            >
              <span className="font-display text-[clamp(1.75rem,4.4vw,3.5rem)] font-semibold leading-[1.05] text-ink transition-colors duration-150 group-hover:text-accent">
                Is mold remediation covered by insurance?
              </span>
              <span
                aria-hidden
                className="flex shrink-0 items-center gap-2 text-small font-semibold text-accent transition-transform duration-150 group-hover:translate-x-1"
              >
                Read the straight answer →
              </span>
            </Link>
          </ScrollReveal>
          <ScrollReveal delayMs={80}>
            <Link
              href="/mold-and-your-health"
              className="group flex flex-col gap-3 py-12 md:flex-row md:items-end md:justify-between md:gap-8 md:py-16"
            >
              <span className="font-display text-[clamp(1.75rem,4.4vw,3.5rem)] font-semibold leading-[1.05] text-ink transition-colors duration-150 group-hover:text-accent">
                Mold and your health: what&apos;s actually known
              </span>
              <span
                aria-hidden
                className="flex shrink-0 items-center gap-2 text-small font-semibold text-accent transition-transform duration-150 group-hover:translate-x-1"
              >
                Read it straight →
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Closing call band — the phone number at the largest size on the
          page, set directly on solid accent green. No gray card. */}
      <section data-closing-cta className="bg-accent py-20 md:py-28">
        <div className="container-page">
          <ScrollReveal className="flex flex-col items-start gap-8">
            <p className="max-w-2xl font-display text-h3 font-semibold text-on-accent">
              Not sure what you&apos;re dealing with? An inspection gives you a straight answer.
            </p>
            {PHONE_SET ? (
              <a
                href={PHONE_TEL!}
                className="press-scale font-display text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-none tracking-tight text-on-accent underline decoration-on-accent/40 decoration-2 underline-offset-[10px] transition-opacity duration-150 hover:opacity-85"
              >
                {PHONE_DISPLAY}
              </a>
            ) : (
              <span className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-none tracking-tight text-on-accent opacity-80">
                [PHONE]
              </span>
            )}
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
