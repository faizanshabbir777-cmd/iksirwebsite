import type { Metadata } from "next";
import { studies, researchStats } from "content/research";
import { pathwayLabels } from "content/ingredients";
import { AnnouncementBar } from "components/sections/announcement-bar";
import { SiteHeader } from "components/sections/site-header";
import { SiteFooter } from "components/sections/site-footer";
import { Eyebrow, DisplayHeading, Section } from "components/ui/section";

export const metadata: Metadata = {
  title: "The Science — Published Research Behind GlowSync™",
  description:
    "Every citeable study behind the GlowSync™ formula. Grouped by pathway: Engine, Matrix, Balance.",
};

const pathwayOrder = ["engine", "matrix", "balance"] as const;

export default function ResearchPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Section className="bg-iksir-forest text-iksir-parchment" pattern>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>The science</Eyebrow>
            <DisplayHeading as="h1" className="mt-4 text-iksir-parchment">
              We show our working.
            </DisplayHeading>
            <p className="mx-auto mt-6 max-w-xl text-base text-iksir-parchment/75 md:text-lg">
              Every active in GlowSync™ is included at the dose used in the
              study we cite. This page lists every citeable study behind the
              formula.
            </p>
          </div>
          <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-3 gap-6 border-t border-iksir-parchment/15 pt-10">
            {researchStats.map((s) => (
              <li key={s.label} className="text-center">
                <div className="font-mono-data text-4xl text-iksir-gold-soft md:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.16em] text-iksir-parchment/60">
                  {s.label}
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {pathwayOrder.map((pathway) => {
          const label = pathwayLabels[pathway];
          const items = studies.filter((s) => s.pathway === pathway);
          if (!items.length) return null;
          return (
            <section
              key={pathway}
              className={`iksir-section ${
                pathway === "matrix" ? "bg-iksir-parchment" : "bg-iksir-white"
              }`}
            >
              <div className="iksir-container">
                <Eyebrow>{label.subtitle}</Eyebrow>
                <h2 className="mt-2 font-display text-3xl text-iksir-forest md:text-5xl">
                  {label.title}
                </h2>
                <div className="mt-10 space-y-6">
                  {items.map((s) => (
                    <article
                      key={s.title}
                      className="rounded-2xl border border-iksir-line/70 bg-iksir-white p-6 md:p-8"
                    >
                      <h3 className="font-display text-xl text-iksir-forest md:text-2xl">
                        {s.title}
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-3 text-xs">
                        <span className="rounded-full border border-iksir-line/70 px-3 py-1 text-iksir-charcoal">
                          {s.journal}
                        </span>
                        <span className="rounded-full border border-iksir-line/70 px-3 py-1 text-iksir-charcoal">
                          {s.year}
                        </span>
                        <span className="rounded-full border border-iksir-line/70 px-3 py-1 text-iksir-charcoal">
                          {s.design}
                        </span>
                        {s.sampleSize && (
                          <span className="rounded-full border border-iksir-gold/40 px-3 py-1 font-mono-data text-iksir-gold">
                            {s.sampleSize}
                          </span>
                        )}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-iksir-charcoal/80">
                        {s.finding}
                      </p>
                      {s.pubmedId && (
                        <p className="mt-3 font-mono-data text-[11px] text-iksir-muted">
                          PubMed: {s.pubmedId}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </>
  );
}
