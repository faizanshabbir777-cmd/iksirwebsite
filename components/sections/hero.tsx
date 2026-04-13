import Link from "next/link";
import { hero } from "content/voice";
import { BrandImage } from "components/ui/brand-image";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-iksir-forest text-iksir-parchment">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 iksir-pattern opacity-[0.08]"
      />
      <div className="iksir-container relative grid gap-12 pt-16 pb-20 md:grid-cols-12 md:gap-16 md:pt-24 md:pb-28">
        <div className="md:col-span-7 md:pt-8">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-gold">
            {hero.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] text-iksir-parchment md:text-7xl lg:text-[88px]">
            {hero.headline}
            <br />
            <span className="italic text-iksir-gold-soft">{hero.subhead}</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-iksir-parchment/80 md:text-lg">
            {hero.body}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-iksir-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-iksir-forest transition hover:bg-iksir-gold-soft"
            >
              {hero.primaryCta.label}
              <span
                aria-hidden
                className="transition group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 text-sm tracking-[0.14em] uppercase text-iksir-parchment/80 transition hover:text-iksir-parchment"
            >
              {hero.secondaryCta.label} <span aria-hidden>↓</span>
            </Link>
          </div>
          <p className="mt-10 font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-parchment/55">
            {hero.trustLine}
          </p>
        </div>
        <div className="relative md:col-span-5">
          <BrandImage
            slot={1}
            src="hero-pouch.jpg"
            alt="IKSIR GlowSync™ pouch on a marble surface in soft morning light"
            note="The IKSIR GlowSync™ pouch standing on a travertine kitchen counter, beside a tall glass of strawberry-pink liquid and the golden scoop. Soft morning window light. The geometric pattern on the pouch catches the light."
            width={1600}
            height={2000}
            sizes="(min-width: 768px) 40vw, 100vw"
            priority
            className="aspect-[4/5] md:aspect-[5/6]"
          />
        </div>
      </div>

      {/* Press strip — "as seen in" — sits inside the hero block per brief */}
      <div className="relative border-t border-iksir-parchment/15 bg-iksir-forest-deep">
        <div className="iksir-container py-6">
          <p className="text-center font-mono-data text-[10px] uppercase tracking-[0.24em] text-iksir-parchment/45">
            As featured in
          </p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 md:gap-x-16">
            {[
              "VOGUE",
              "FORBES",
              "COSMOPOLITAN",
              "FOODNAVIGATOR",
              "STYLIST",
              "WOMEN'S HEALTH",
            ].map((p) => (
              <li
                key={p}
                className="font-display text-lg tracking-[0.18em] text-iksir-parchment/55 md:text-xl"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
