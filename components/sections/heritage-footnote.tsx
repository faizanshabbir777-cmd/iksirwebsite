import { heritage } from "content/voice";

/**
 * Section 9 — The heritage footnote.
 * Quiet. Discovered, not announced. The geometric pattern shows through more
 * prominently here (15–20% opacity) per the brief.
 */
export function HeritageFootnote() {
  return (
    <section className="relative bg-iksir-parchment py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 iksir-pattern opacity-[0.18]"
      />
      <div className="iksir-container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-3xl leading-[1.25] text-iksir-forest md:text-5xl">
            {heritage.body}
          </p>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-iksir-charcoal/80 md:text-base">
            {heritage.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}
