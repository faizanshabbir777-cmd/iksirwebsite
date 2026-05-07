import type { Metadata } from "next";
import Link from "next/link";
import { brand, edhi, heritage } from "content/voice";
import { BrandImage } from "components/ui/brand-image";
import { AnnouncementBar } from "components/sections/announcement-bar";
import { SiteHeader } from "components/sections/site-header";
import { SiteFooter } from "components/sections/site-footer";
import { Eyebrow, DisplayHeading, Section } from "components/ui/section";

export const metadata: Metadata = {
  title: "Our Story — Why IKSIR Exists",
  description:
    "We looked for a supplement that understood our biology AND our values. It didn't exist. So we built one.",
};

export default function StoryPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Section className="bg-iksir-forest text-iksir-parchment" pattern>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Our story</Eyebrow>
            <DisplayHeading as="h1" className="mt-4 text-iksir-parchment">
              We made the supplement we couldn't find.
            </DisplayHeading>
          </div>
        </Section>

        <Section className="bg-iksir-white">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl text-iksir-forest md:text-5xl">
              The search.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-iksir-charcoal md:text-lg">
              <p>
                We looked for a supplement that understood our biology AND our
                values. One that was halal — properly, not as a checkbox. One
                that used ingredients at the doses proven in clinical trials,
                not sprinkled at fractions. One that acknowledged that our skin
                changes every 28 days and formulated around that reality.
              </p>
              <p>It didn't exist. So we built one.</p>
            </div>
          </div>
        </Section>

        <Section className="bg-iksir-parchment">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl text-iksir-forest md:text-5xl">
              The formula.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-iksir-charcoal md:text-lg">
              <p>
                21 active ingredients across three pathways: cellular energy,
                dermal renewal, and hormonal support. Three branded ingredients
                — Verisol®, AstraGin®, Quatrefolic® — each with published
                clinical data. Every dose printed on the label, in milligrams,
                no asterisks.
              </p>
              <p>
                We spent eighteen months reformulating. The pharmacists on our
                team read every paper. The nutritionists challenged every dose.
                The result is a formula we'd stake our name on — and we did.
              </p>
            </div>
          </div>
        </Section>

        <Section className="bg-iksir-white">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl text-iksir-forest md:text-5xl">
              The heritage.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-iksir-charcoal md:text-lg">
              <p>{heritage.body}</p>
              <p>{heritage.footnote}</p>
              <p>
                The geometric tessellation pattern on every {brand.product}{" "}
                pouch is derived from this same tradition — the mathematical
                beauty of Islamic geometry, expressed through design. It isn't
                decoration. It's who we are.
              </p>
            </div>
          </div>
        </Section>

        <section className="relative bg-iksir-forest py-24 text-iksir-parchment md:py-32">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 iksir-pattern opacity-[0.06]"
          />
          <div className="iksir-container relative mx-auto max-w-3xl">
            <h2 className="font-display text-3xl md:text-5xl">The mission.</h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-iksir-parchment/80 md:text-lg">
              <p>{edhi.headline}</p>
              <p>{edhi.body}</p>
            </div>
            <div className="mt-12 border-t border-iksir-parchment/15 pt-8">
              <div className="font-display text-5xl text-iksir-gold-soft md:text-6xl">
                {edhi.donatedToDate}
              </div>
              <p className="mt-2 font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-parchment/60">
                {edhi.donatedLabel}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/edhi"
                className="inline-flex items-center gap-2 rounded-lg bg-iksir-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-iksir-forest transition hover:bg-iksir-gold-soft"
              >
                Learn about the Edhi Foundation <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>

        <Section className="bg-iksir-parchment">
          <div className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5">
              <BrandImage
                slot={20}
                src="founder-portrait.jpg"
                alt="The IKSIR founder"
                note="Editorial founder portrait — modest dress, natural light, warm background"
                width={1200}
                height={1500}
                className="aspect-[4/5]"
              />
            </div>
            <div className="md:col-span-7">
              <Eyebrow>A note from the founder</Eyebrow>
              <div className="mt-6 space-y-5 font-display text-xl leading-[1.4] text-iksir-forest md:text-2xl">
                <p>
                  I built {brand.name} because my mum kept asking me to read
                  supplement labels for her in the chemist on Edgware Road. Half
                  of them had gelatin she couldn't take. The other half were
                  sprinkled with the right ingredients at the wrong doses.
                </p>
                <p>
                  I'm a pharmacist by training. I knew what a clinical dose
                  looked like, and I knew it wasn't on those shelves. So I spent
                  eighteen months — and a lot of nervous late-night calls with
                  my dermatologist — building the daily I wished I could have
                  given her.
                </p>
                <p>
                  {brand.name} is what happens when you refuse to compromise on
                  either of the two things that mattered to us: faith and
                  evidence.
                </p>
              </div>
              <p className="mt-8 font-display text-3xl italic text-iksir-moss">
                — Aisha
              </p>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
