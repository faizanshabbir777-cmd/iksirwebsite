import Link from "next/link";
import { halal } from "content/voice";
import { BrandImage } from "components/ui/brand-image";
import { DisplayHeading, Eyebrow, Section } from "components/ui/section";

/**
 * Section 7 — The Halal Promise.
 * Includes a small 3-step QR-to-certificate flow visual.
 */
export function HalalPromise() {
  return (
    <Section className="bg-iksir-white">
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <BrandImage
            slot={17}
            src="halal-qr-flow.jpg"
            alt="An iPhone scanning the QR code on the IKSIR pouch, opening the bilingual halal certificate"
            note="A hand holding the IKSIR GlowSync™ pouch with an iPhone overlaid mid-scan. The phone screen shows the bilingual HMC halal certificate page. Soft window light on travertine."
            width={1500}
            height={1800}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-[5/6]"
          />
        </div>
        <div className="md:col-span-7">
          <Eyebrow>{halal.eyebrow}</Eyebrow>
          <DisplayHeading className="mt-4">{halal.headline}</DisplayHeading>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-iksir-charcoal/85 md:text-lg">
            {halal.body}
          </p>

          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {halal.steps.map((step, i) => (
              <li
                key={step}
                className="rounded-2xl border border-iksir-line/70 bg-iksir-parchment p-5"
              >
                <div className="font-mono-data text-[10px] uppercase tracking-[0.2em] text-iksir-gold">
                  Step {i + 1}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-iksir-charcoal">
                  {step}
                </p>
              </li>
            ))}
          </ol>

          <Link
            href={halal.cta.href}
            className="mt-8 inline-flex items-center gap-2 rounded-lg border border-iksir-forest px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-iksir-forest transition hover:bg-iksir-forest hover:text-iksir-parchment"
          >
            {halal.cta.label} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </Section>
  );
}
