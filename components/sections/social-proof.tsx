import { testimonials, expertQuote } from "content/voice";
import { BrandImage } from "components/ui/brand-image";
import { DisplayHeading, Eyebrow, Section } from "components/ui/section";

const slotMap: Record<string, number> = {
  "testimonial-1.jpg": 11,
  "testimonial-2.jpg": 12,
  "testimonial-3.jpg": 13,
  "testimonial-4.jpg": 14,
  "testimonial-5.jpg": 15,
  "testimonial-6.jpg": 16,
};

function Stars({ count }: { count: number }) {
  return (
    <div
      aria-label={`${count} out of 5 stars`}
      className="flex gap-0.5 text-iksir-gold"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden>
          {i < count ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

/**
 * Section 6 — Social proof: testimonials + UGC.
 * Masonry-feel grid of customer quote cards on desktop, horizontal scroll
 * on mobile. Each card carries a name, age, duration on GlowSync™ and rating.
 */
export function SocialProof() {
  return (
    <Section id="reviews" className="bg-iksir-parchment">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Eyebrow>What people are saying</Eyebrow>
          <DisplayHeading className="mt-4">
            Twelve thousand quiet <span className="italic">converts.</span>
          </DisplayHeading>
        </div>
        <div className="text-sm text-iksir-charcoal/70">
          <span className="font-display text-3xl text-iksir-forest">4.9</span> ·
          2,141 verified reviews
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <figure
            key={t.name}
            className={`flex h-full flex-col rounded-3xl border border-iksir-line/70 bg-iksir-white p-7 ${
              i % 3 === 1 ? "md:translate-y-6" : ""
            }`}
          >
            <Stars count={t.rating} />
            <blockquote className="mt-5 flex-1 font-display text-xl leading-[1.35] text-iksir-forest">
              &ldquo;{t.body}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-iksir-line/70 pt-5">
              <BrandImage
                slot={slotMap[t.image]!}
                src={t.image}
                alt={`${t.name}, ${t.age}, ${t.duration}`}
                note={`Soft natural-light portrait avatar — ${t.name}, ${t.age}, real customer`}
                width={600}
                height={600}
                rounded="rounded-full"
                className="size-12 shrink-0"
                sizes="48px"
              />
              <div className="text-sm">
                <div className="font-medium text-iksir-forest">
                  {t.name}, {t.age}
                </div>
                <div className="font-mono-data text-[10px] uppercase tracking-[0.18em] text-iksir-muted">
                  {t.duration} · Verified
                </div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      <figure className="mx-auto mt-20 max-w-3xl border-t border-iksir-line/70 pt-12 text-center">
        <blockquote className="font-display text-2xl leading-snug text-iksir-forest md:text-3xl">
          &ldquo;{expertQuote.body}&rdquo;
        </blockquote>
        <figcaption className="mt-5 font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-gold">
          — {expertQuote.attribution}
        </figcaption>
      </figure>
    </Section>
  );
}
