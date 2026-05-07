import type { Metadata } from "next";
import { halal } from "content/voice";
import { certifications } from "content/trust";
import { BrandImage } from "components/ui/brand-image";
import { AnnouncementBar } from "components/sections/announcement-bar";
import { SiteHeader } from "components/sections/site-header";
import { SiteFooter } from "components/sections/site-footer";
import { Eyebrow, DisplayHeading, Section } from "components/ui/section";

export const metadata: Metadata = {
  title: "The Halal Promise — Certified, Not Checkboxed",
  description:
    "Every batch is HMC Halal certified with QR-linked batch testing and a bilingual Transparency Certificate.",
};

const chain = [
  {
    step: "Certifying body",
    detail: "Halal Monitoring Committee (HMC UK) — independent third-party.",
  },
  {
    step: "Ingredient audit",
    detail:
      "Every ingredient individually verified: bovine collagen from halal-slaughtered cattle, no ethanol extraction, no cross-contamination.",
  },
  {
    step: "Manufacturing facility",
    detail:
      "UK-based GMP facility audited for halal compliance. Dedicated production lines.",
  },
  {
    step: "Batch testing",
    detail:
      "Each batch undergoes heavy metal, microbial, and active-assay testing by an ISO 17025 lab.",
  },
  {
    step: "QR-linked certificate",
    detail:
      "Scan the QR code on your pouch → view your batch's test results and bilingual HMC certificate on your phone.",
  },
  {
    step: "Downloadable PDF",
    detail:
      "The full certificate is available as a downloadable PDF in English and Arabic.",
  },
];

export default function HalalPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Section className="bg-iksir-forest text-iksir-parchment" pattern>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>{halal.eyebrow}</Eyebrow>
            <DisplayHeading as="h1" className="mt-4 text-iksir-parchment">
              {halal.headline}
            </DisplayHeading>
            <p className="mx-auto mt-6 max-w-xl text-base text-iksir-parchment/75 md:text-lg">
              {halal.body}
            </p>
          </div>
        </Section>

        <Section className="bg-iksir-white">
          <div className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5">
              <BrandImage
                slot={17}
                src="halal-qr-flow.jpg"
                alt="Scanning the QR code on the IKSIR pouch to view the halal certificate"
                note="Hand holding IKSIR pouch with iPhone mid-scan showing halal certificate page"
                width={1500}
                height={1800}
                className="aspect-[5/6]"
              />
            </div>
            <div className="md:col-span-7">
              <Eyebrow>The full certification chain</Eyebrow>
              <h2 className="mt-3 font-display text-3xl text-iksir-forest md:text-5xl">
                Trace it. All the way back.
              </h2>
              <ol className="mt-10 space-y-6">
                {chain.map((c, i) => (
                  <li key={c.step} className="flex gap-5">
                    <span className="font-mono-data text-sm text-iksir-gold">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-iksir-forest">
                        {c.step}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-iksir-charcoal/80">
                        {c.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        <Section className="bg-iksir-parchment">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>Certifications at a glance</Eyebrow>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {certifications.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-iksir-line/70 bg-iksir-white p-6"
                >
                  <h3 className="font-display text-xl text-iksir-forest">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-sm text-iksir-charcoal/80">
                    {c.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
