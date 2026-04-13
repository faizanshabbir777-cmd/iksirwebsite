import Link from "next/link";
import { brand, footer, edhi } from "content/voice";
import { paymentMethods, certifications } from "content/trust";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-iksir-forest text-iksir-parchment">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 iksir-pattern opacity-[0.08]"
      />
      <div className="relative iksir-container grid gap-12 py-20 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <Link
            href="/"
            className="font-display text-3xl tracking-[0.22em] text-iksir-parchment"
          >
            {brand.wordmark}
          </Link>
          <p className="mt-4 max-w-xs text-sm text-iksir-parchment/65">
            {footer.tagline}
          </p>

          {/* Edhi running counter */}
          <div className="mt-8 rounded-2xl border border-iksir-parchment/15 p-5">
            <div className="font-mono-data text-[10px] uppercase tracking-[0.2em] text-iksir-gold-soft">
              Donated to the Edhi Foundation
            </div>
            <div className="mt-2 font-display text-3xl text-iksir-parchment">
              {edhi.donatedToDate}
            </div>
            <div className="mt-1 text-[11px] text-iksir-parchment/50">
              10% of every pouch · updated daily
            </div>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.16em] text-iksir-gold-soft">
            {certifications.map((c) => (
              <li
                key={c.id}
                className="rounded-full border border-iksir-parchment/20 px-3 py-1"
              >
                {c.name}
              </li>
            ))}
          </ul>
        </div>

        {footer.columns.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <h3 className="font-mono-data text-[10px] uppercase tracking-[0.22em] text-iksir-gold-soft">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-iksir-parchment/85">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition hover:text-iksir-parchment"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative border-t border-iksir-parchment/15">
        <div className="iksir-container flex flex-col items-start justify-between gap-4 py-6 text-[11px] uppercase tracking-[0.16em] text-iksir-parchment/55 md:flex-row md:items-center">
          <p>© {year} IKSIR Wellness Ltd · Registered in England</p>
          <ul className="flex gap-5">
            {footer.legal.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2 text-iksir-parchment/55">
            {paymentMethods.map((p) => (
              <li
                key={p}
                className="rounded border border-iksir-parchment/20 px-2 py-1 text-[10px]"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
