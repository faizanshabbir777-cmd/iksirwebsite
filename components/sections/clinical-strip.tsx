import { clinicalStrip } from "content/voice";

/**
 * Section 4 — The clinical evidence strip.
 * Forest background. Gold monospace numbers. Full-bleed, no container padding.
 */
export function ClinicalStrip() {
  return (
    <section
      aria-label="Clinical evidence at a glance"
      className="relative bg-iksir-forest py-16 text-iksir-parchment md:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 iksir-pattern opacity-[0.06]"
      />
      <div className="iksir-container relative">
        <ul className="grid grid-cols-2 gap-y-12 md:grid-cols-4 md:gap-x-8">
          {clinicalStrip.map((stat) => (
            <li
              key={stat.label}
              className="border-l border-iksir-parchment/15 px-6 first:border-l-0 md:px-8"
            >
              <div className="font-mono-data text-5xl font-medium text-iksir-gold-soft md:text-6xl">
                {stat.value}
              </div>
              <div className="mt-3 text-xs leading-relaxed uppercase tracking-[0.16em] text-iksir-parchment/70">
                {stat.label}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
