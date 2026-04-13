import Link from "next/link";
import { finalCta } from "content/voice";
import { BrandImage } from "components/ui/brand-image";

/**
 * Section 10 — Final CTA / conversion module.
 * Product image left. Subscribe-default purchase module right.
 * Trust badges strip below.
 */
export function FinalCta() {
  const { product } = finalCta;
  return (
    <section className="bg-iksir-white py-24 md:py-32">
      <div className="iksir-container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-gold">
            {finalCta.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] text-iksir-forest md:text-6xl">
            {finalCta.headline}
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-6">
            <BrandImage
              slot={22}
              src="product-glowsync-detail.jpg"
              alt="IKSIR GlowSync™ pouch with golden scoop on travertine"
              note="Hero product still life — the IKSIR GlowSync™ pouch standing on travertine, golden scoop beside it, embossed geometric pattern catching raking light. Tall glass of strawberry-pink GlowSync mixed with water beside it."
              width={1600}
              height={2000}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-[4/5]"
            />
          </div>

          <div className="md:col-span-6 md:pt-6">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-gold">
              {product.spec}
            </p>
            <h3 className="mt-3 font-display text-4xl text-iksir-forest md:text-5xl">
              {product.name}
            </h3>

            {/* Subscribe option (default, gold border) */}
            <fieldset className="mt-8 space-y-3">
              <legend className="sr-only">Choose how to buy</legend>

              <label className="flex cursor-pointer items-start gap-4 rounded-2xl border-2 border-iksir-gold bg-iksir-parchment p-5">
                <input
                  type="radio"
                  name="plan"
                  value="subscribe"
                  defaultChecked
                  className="mt-1 size-4 accent-iksir-gold"
                />
                <span className="flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-iksir-forest">
                      {product.subscribe.label}
                    </span>
                    <span className="font-display text-2xl text-iksir-forest">
                      {product.subscribe.price}
                      <span className="text-sm text-iksir-charcoal/60">
                        {product.subscribe.cadence}
                      </span>
                    </span>
                  </span>
                  <span className="mt-1 block font-mono-data text-[11px] uppercase tracking-[0.18em] text-iksir-gold">
                    That&apos;s {product.subscribe.perDay}
                  </span>
                  <span className="mt-1 block text-xs text-iksir-charcoal/65">
                    {product.subscribe.note}
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-iksir-line/80 p-5">
                <input
                  type="radio"
                  name="plan"
                  value="once"
                  className="mt-1 size-4 accent-iksir-forest"
                />
                <span className="flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-iksir-forest">
                      {product.oneTime.label}
                    </span>
                    <span className="font-display text-xl text-iksir-charcoal">
                      {product.oneTime.price}
                    </span>
                  </span>
                  <span className="mt-1 block font-mono-data text-[10px] uppercase tracking-[0.18em] text-iksir-muted">
                    {product.oneTime.perDay}
                  </span>
                </span>
              </label>
            </fieldset>

            <Link
              href={product.primaryCta.href}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-iksir-forest px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-iksir-parchment transition hover:bg-iksir-forest-deep"
            >
              {product.primaryCta.label} <span aria-hidden>→</span>
            </Link>
            <Link
              href={product.secondaryCta.href}
              className="mt-3 block text-center text-xs uppercase tracking-[0.18em] text-iksir-charcoal/65"
            >
              {product.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Trust badges strip */}
        <ul className="mx-auto mt-16 flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-iksir-line/70 pt-10 text-center">
          {product.badges.map((b) => (
            <li
              key={b}
              className="flex items-center gap-2 font-mono-data text-[11px] uppercase tracking-[0.18em] text-iksir-charcoal/70"
            >
              <span
                aria-hidden
                className="size-1.5 rounded-full bg-iksir-gold"
              />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
