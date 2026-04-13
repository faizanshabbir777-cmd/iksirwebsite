import Link from "next/link";
import { pathways } from "content/voice";
import { GeometricIcon, GeometricIconName } from "components/ui/geometric-icon";
import { DisplayHeading, Eyebrow, Section } from "components/ui/section";

/**
 * Section 3 — The three-pathway system: GlowSync™.
 * Engine · Matrix · Balance. Each pathway gets a custom geometric icon
 * derived from the tessellation pattern, mirroring the brief.
 */
export function ThreePathways() {
  return (
    <Section id="glowsync" className="bg-iksir-parchment" pattern>
      <div className="max-w-3xl">
        <Eyebrow>The GlowSync™ system</Eyebrow>
        <DisplayHeading className="mt-4">
          Three pathways. <span className="italic">One ritual.</span>
        </DisplayHeading>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-iksir-charcoal/85 md:text-lg">
          GlowSync™ is built around a deliberately simple idea: skin needs
          energy, building blocks, and hormonal balance — together. We organised
          21 active ingredients into three pathways so you always know what each
          capsule is doing.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:mt-20 md:grid-cols-3">
        {pathways.map((p) => (
          <article
            key={p.id}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-iksir-line/70 bg-iksir-white p-8 transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(15,46,31,0.25)] md:p-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 iksir-pattern opacity-0 transition group-hover:opacity-[0.05]"
            />
            <div className="relative">
              <GeometricIcon
                name={p.icon as GeometricIconName}
                className="h-14 w-14 text-iksir-gold"
              />
              <p className="mt-8 font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-gold">
                {p.subtitle}
              </p>
              <h3 className="mt-2 font-display text-3xl text-iksir-forest md:text-4xl">
                {p.title}
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-iksir-charcoal/85">
                {p.body}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <Link
          href="/ingredients"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-iksir-forest underline decoration-iksir-gold decoration-2 underline-offset-8 transition hover:text-iksir-forest-deep"
        >
          See the full formula <span aria-hidden>→</span>
        </Link>
      </div>
    </Section>
  );
}
