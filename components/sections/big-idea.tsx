import { bigIdea } from "content/voice";
import { Eyebrow, Section } from "components/ui/section";

/**
 * Section 2 — The single big idea.
 * "Collagen alone isn't enough." Reframes the entire category in one beat,
 * then visualises the depleted-vs-energised fibroblast as a simple two-panel
 * diagram (no Lottie required — pure CSS so it works without runtime deps).
 */
export function BigIdea() {
  return (
    <Section id="how-it-works" className="bg-iksir-white">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>{bigIdea.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-4xl leading-[1.05] text-iksir-forest md:text-6xl">
          {bigIdea.headline}
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-iksir-charcoal md:text-lg">
          {bigIdea.body}
        </p>
        <p className="mt-4 font-mono-data text-[11px] uppercase tracking-[0.18em] text-iksir-muted">
          {bigIdea.citation}
        </p>
      </div>

      {/* Two-panel diagram: depleted vs energised fibroblast */}
      <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-2 md:gap-10">
        <FibroblastPanel
          variant="depleted"
          label={bigIdea.diagram.leftLabel}
          body={bigIdea.diagram.leftBody}
        />
        <FibroblastPanel
          variant="energised"
          label={bigIdea.diagram.rightLabel}
          body={bigIdea.diagram.rightBody}
        />
      </div>
    </Section>
  );
}

function FibroblastPanel({
  variant,
  label,
  body,
}: {
  variant: "depleted" | "energised";
  label: string;
  body: string;
}) {
  const isEnergised = variant === "energised";
  return (
    <figure
      className={`relative overflow-hidden rounded-3xl border border-iksir-line/70 p-8 md:p-10 ${
        isEnergised
          ? "bg-iksir-forest text-iksir-parchment"
          : "bg-iksir-parchment-deep/60"
      }`}
    >
      <svg
        viewBox="0 0 200 200"
        className="mx-auto h-44 w-44 md:h-52 md:w-52"
        fill="none"
        stroke={isEnergised ? "#D4B56A" : "#8A8A8A"}
        strokeWidth="1.25"
      >
        {/* fibroblast cell outline */}
        <path d="M40,100 C40,60 80,30 120,40 C160,50 175,90 165,130 C155,170 110,180 75,160 C45,145 35,120 40,100 Z" />
        {/* nucleus */}
        <ellipse cx="105" cy="100" rx="22" ry="16" />
        {/* ATP markers */}
        {isEnergised
          ? Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const x = 105 + Math.cos(angle) * 50;
              const y = 100 + Math.sin(angle) * 40;
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="4" fill="#B8963E" stroke="none" />
                  <text
                    x={x + 6}
                    y={y + 3}
                    fontSize="7"
                    fill="#D4B56A"
                    fontFamily="monospace"
                  >
                    ATP
                  </text>
                </g>
              );
            })
          : Array.from({ length: 4 }).map((_, i) => (
              <circle
                key={i}
                cx={70 + i * 20}
                cy={150}
                r="3"
                fill="#8A8A8A"
                stroke="none"
              />
            ))}
        {/* collagen "bricks" arriving on the left */}
        <g
          stroke={isEnergised ? "#D4B56A" : "#8A8A8A"}
          strokeWidth="1.25"
          fill="none"
        >
          <rect x="10" y="80" width="14" height="6" />
          <rect x="10" y="92" width="14" height="6" />
          <rect x="10" y="104" width="14" height="6" />
        </g>
        {/* outgoing fibres only when energised */}
        {isEnergised && (
          <g stroke="#D4B56A" strokeWidth="1" strokeLinecap="round">
            <line x1="160" y1="70" x2="190" y2="55" />
            <line x1="170" y1="100" x2="195" y2="95" />
            <line x1="160" y1="135" x2="190" y2="150" />
          </g>
        )}
      </svg>
      <figcaption className="mt-6 text-center">
        <p
          className={`font-mono-data text-[11px] uppercase tracking-[0.22em] ${
            isEnergised ? "text-iksir-gold-soft" : "text-iksir-muted"
          }`}
        >
          {label}
        </p>
        <p
          className={`mt-3 text-sm leading-relaxed ${
            isEnergised ? "text-iksir-parchment/80" : "text-iksir-charcoal/85"
          }`}
        >
          {body}
        </p>
      </figcaption>
    </figure>
  );
}
