import type { Metadata } from "next";
import Link from "next/link";
import { ingredients, pathwayLabels } from "content/ingredients";
import { brand } from "content/voice";
import { AnnouncementBar } from "components/sections/announcement-bar";
import { SiteHeader } from "components/sections/site-header";
import { SiteFooter } from "components/sections/site-footer";
import { Eyebrow, DisplayHeading, Section } from "components/ui/section";
import {
  GeometricIcon,
  type GeometricIconName,
} from "components/ui/geometric-icon";

export const metadata: Metadata = {
  title: "The Formula — Every Ingredient at Clinical Dose",
  description:
    "21 active ingredients across three pathways. Every dose matches the published research it cites.",
};

const pathwayOrder = ["engine", "matrix", "balance"] as const;
const iconMap: Record<string, GeometricIconName> = {
  engine: "hexagon",
  matrix: "lattice",
  balance: "circle",
};

export default function IngredientsPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Section className="bg-iksir-forest text-iksir-parchment" pattern>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>The formula</Eyebrow>
            <DisplayHeading as="h1" className="mt-4 text-iksir-parchment">
              21 ingredients. Every dose published.
            </DisplayHeading>
            <p className="mx-auto mt-6 max-w-xl text-base text-iksir-parchment/75 md:text-lg">
              Every active in {brand.product} is included at the dose used in
              the study we cite. We publish the dossier in full — references,
              batch reports, third-party assays — because if you can't show your
              working, you don't have a product.
            </p>
          </div>
        </Section>

        {pathwayOrder.map((pathway) => {
          const label = pathwayLabels[pathway];
          const items = ingredients.filter((i) => i.pathway === pathway);
          return (
            <section
              key={pathway}
              className={`iksir-section ${
                pathway === "matrix" ? "bg-iksir-parchment" : "bg-iksir-white"
              }`}
            >
              <div className="iksir-container">
                <div className="flex items-center gap-4">
                  <GeometricIcon
                    name={iconMap[pathway]!}
                    className="h-10 w-10 text-iksir-gold"
                  />
                  <div>
                    <Eyebrow>{label.subtitle}</Eyebrow>
                    <h2 className="font-display text-3xl text-iksir-forest md:text-5xl">
                      {label.title}
                    </h2>
                  </div>
                </div>

                <div className="mt-12 space-y-10">
                  {items.map((ing) => (
                    <article
                      key={ing.name}
                      className="rounded-3xl border border-iksir-line/70 bg-iksir-white p-7 md:p-10"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-4">
                        <div>
                          <h3 className="font-display text-2xl text-iksir-forest md:text-3xl">
                            {ing.name}
                            {ing.branded && (
                              <span className="ml-2 text-xs text-iksir-gold">
                                ®
                              </span>
                            )}
                          </h3>
                          <p className="mt-1 text-sm text-iksir-muted">
                            {ing.form}
                          </p>
                        </div>
                        <span className="font-mono-data text-2xl text-iksir-forest md:text-3xl">
                          {ing.dose}
                        </span>
                      </div>

                      <p className="mt-6 max-w-3xl text-base leading-relaxed text-iksir-charcoal">
                        {ing.why}
                      </p>

                      {ing.efsaClaims.length > 0 && (
                        <div className="mt-6 border-t border-iksir-line/60 pt-6">
                          <p className="font-mono-data text-[10px] uppercase tracking-[0.2em] text-iksir-gold">
                            EFSA-authorised claims
                          </p>
                          <ul className="mt-3 space-y-1 text-sm text-iksir-charcoal/80">
                            {ing.efsaClaims.map((c) => (
                              <li key={c} className="flex gap-3">
                                <span
                                  aria-hidden
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-iksir-gold"
                                />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {ing.research.length > 0 && (
                        <div className="mt-6 border-t border-iksir-line/60 pt-6">
                          <p className="font-mono-data text-[10px] uppercase tracking-[0.2em] text-iksir-muted">
                            Published research
                          </p>
                          {ing.research.map((r) => (
                            <p
                              key={r.journal + r.year}
                              className="mt-3 text-sm text-iksir-charcoal/75"
                            >
                              <span className="font-medium text-iksir-charcoal">
                                {r.journal}
                              </span>{" "}
                              ({r.year}, {r.design}) — {r.finding}
                            </p>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        <section className="bg-iksir-forest py-16 text-center text-iksir-parchment md:py-20">
          <div className="iksir-container">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-gold-soft">
              Full transparency
            </p>
            <p className="mx-auto mt-4 max-w-xl text-base text-iksir-parchment/75">
              The full Nutritional Information panel is available as a
              downloadable PDF. Every batch test result is QR-linked from your
              pouch.
            </p>
            <Link
              href="/research"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-iksir-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-iksir-forest transition hover:bg-iksir-gold-soft"
            >
              View published research <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
