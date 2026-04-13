import Link from "next/link";
import { edhi } from "content/voice";
import { BrandImage } from "components/ui/brand-image";

/**
 * Section 8 — The Edhi Foundation. Impact as identity.
 * Forest background, gold text. Running donation total on the left,
 * dignified grid of project photography on the right.
 */
export function EdhiFoundation() {
  return (
    <section
      id="edhi"
      className="relative overflow-hidden bg-iksir-forest text-iksir-parchment"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 iksir-pattern opacity-[0.06]"
      />
      <div className="iksir-container relative grid gap-14 py-24 md:grid-cols-12 md:gap-16 md:py-32">
        <div className="md:col-span-6">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-gold-soft">
            {edhi.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] md:text-6xl">
            {edhi.headline}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-iksir-parchment/80 md:text-lg">
            {edhi.body}
          </p>
          <div className="mt-12 border-y border-iksir-parchment/15 py-8">
            <div className="font-display text-6xl text-iksir-gold-soft md:text-7xl">
              {edhi.donatedToDate}
            </div>
            <div className="mt-2 font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-parchment/60">
              {edhi.donatedLabel}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={edhi.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg bg-iksir-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-iksir-forest transition hover:bg-iksir-gold-soft"
            >
              {edhi.primaryCta.label} <span aria-hidden>→</span>
            </Link>
            <Link
              href={edhi.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-lg border border-iksir-parchment/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-iksir-parchment transition hover:border-iksir-parchment"
            >
              {edhi.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="grid grid-cols-2 gap-3">
            <BrandImage
              slot={18}
              src="edhi-ambulance.jpg"
              alt="Edhi Foundation ambulance"
              note="Documentary photograph of an Edhi Foundation ambulance on a quiet street at dawn. Dignified, never staged."
              width={1200}
              height={1500}
              className="aspect-[4/5]"
            />
            <BrandImage
              slot={19}
              src="edhi-shelter.jpg"
              alt="Edhi Foundation women's shelter"
              note="Documentary photograph of a women's shelter run by the Edhi Foundation — a quiet courtyard, hands kneading dough, soft daylight."
              width={1200}
              height={1500}
              className="aspect-[4/5] mt-8"
            />
            <BrandImage
              slot={20}
              src="edhi-orphanage.jpg"
              alt="Edhi Foundation orphanage classroom"
              note="Documentary photograph of children in an Edhi Foundation orphanage classroom. Books, sunlight, the back of a teacher's head. Dignified."
              width={1200}
              height={1500}
              className="aspect-[4/5]"
            />
            <BrandImage
              slot={21}
              src="edhi-volunteers.jpg"
              alt="Edhi Foundation volunteers"
              note="Documentary photograph of two Edhi volunteers loading supplies. Quiet competence. Soft golden hour light."
              width={1200}
              height={1500}
              className="aspect-[4/5] mt-8"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
