"use client";

import { useState } from "react";
import { cycle } from "content/voice";
import { DisplayHeading, Eyebrow, Section } from "components/ui/section";

/**
 * Section 5 — Cycle-aligned positioning. The differentiator.
 * Interactive 28-day timeline: clicking a phase expands its detail beneath.
 * Touch-friendly, keyboard accessible, respects prefers-reduced-motion via
 * the global CSS rule.
 */
export function CyclePhases() {
  const [active, setActive] = useState(0);
  const phase = cycle.phases[active]!;

  return (
    <Section id="cycle" className="bg-iksir-white">
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <Eyebrow>{cycle.eyebrow}</Eyebrow>
          <DisplayHeading className="mt-4">{cycle.headline}</DisplayHeading>
          <p className="mt-6 text-base leading-relaxed text-iksir-charcoal/85 md:text-lg">
            {cycle.body}
          </p>
          <CycleDial activeIndex={active} phaseCount={cycle.phases.length} />
        </div>

        <div className="md:col-span-7">
          {/* Phase pills — desktop horizontal timeline, mobile horizontal scroll */}
          <div
            role="tablist"
            aria-label="Cycle phases"
            className="-mx-1 flex gap-2 overflow-x-auto pb-2 md:mx-0 md:gap-3"
          >
            {cycle.phases.map((p, i) => {
              const isActive = i === active;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`phase-panel-${p.id}`}
                  id={`phase-tab-${p.id}`}
                  onClick={() => setActive(i)}
                  className="group flex min-w-[150px] flex-1 flex-col items-start rounded-2xl border px-5 py-4 text-left transition"
                  style={{
                    borderColor: isActive
                      ? `var(${p.colorVar})`
                      : "var(--color-iksir-line)",
                    backgroundColor: isActive
                      ? `color-mix(in srgb, var(${p.colorVar}) 12%, var(--color-iksir-white))`
                      : "var(--color-iksir-white)",
                  }}
                >
                  <span
                    className="font-mono-data text-[10px] uppercase tracking-[0.18em]"
                    style={{ color: `var(${p.colorVar})` }}
                  >
                    {p.days}
                  </span>
                  <span className="mt-1 font-display text-2xl text-iksir-forest">
                    {p.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`phase-panel-${phase.id}`}
            aria-labelledby={`phase-tab-${phase.id}`}
            className="mt-8 rounded-3xl border border-iksir-line/70 bg-iksir-parchment-deep/40 p-8 md:p-10"
          >
            <div
              className="font-mono-data text-[11px] uppercase tracking-[0.22em]"
              style={{ color: `var(${phase.colorVar})` }}
            >
              {phase.days}
            </div>
            <h3 className="mt-2 font-display text-3xl text-iksir-forest md:text-4xl">
              {phase.name} phase
            </h3>

            <dl className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <dt className="font-mono-data text-[10px] uppercase tracking-[0.2em] text-iksir-muted">
                  What your skin needs
                </dt>
                <dd className="mt-3 text-base leading-relaxed text-iksir-charcoal">
                  {phase.need}
                </dd>
              </div>
              <div>
                <dt className="font-mono-data text-[10px] uppercase tracking-[0.2em] text-iksir-gold">
                  What GlowSync™ delivers
                </dt>
                <dd className="mt-3 text-base leading-relaxed text-iksir-charcoal">
                  {phase.delivery}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
}

function CycleDial({
  activeIndex,
  phaseCount,
}: {
  activeIndex: number;
  phaseCount: number;
}) {
  // The dial is decorative — it visually tracks the active phase around a
  // 28-day circle. Each phase is mapped to its proportion of the cycle.
  const phaseRanges = [
    { start: 0, end: 5 / 28 }, // menstrual: days 1–5
    { start: 5 / 28, end: 13 / 28 }, // follicular: days 6–13
    { start: 13 / 28, end: 16 / 28 }, // ovulation: days 14–16
    { start: 16 / 28, end: 1 }, // luteal: days 17–28
  ];

  const range = phaseRanges[activeIndex] ?? phaseRanges[0]!;
  const mid = (range.start + range.end) / 2;
  const angle = mid * 2 * Math.PI - Math.PI / 2;
  const r = 90;
  const cx = 110;
  const cy = 110;
  const dotX = cx + Math.cos(angle) * r;
  const dotY = cy + Math.sin(angle) * r;

  return (
    <div className="mt-12 hidden md:block">
      <svg viewBox="0 0 220 220" className="h-56 w-56" aria-hidden>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--color-iksir-line)"
          strokeWidth="1"
        />
        {/* phase arcs */}
        {phaseRanges.map((p, i) => {
          const startAngle = p.start * 2 * Math.PI - Math.PI / 2;
          const endAngle = p.end * 2 * Math.PI - Math.PI / 2;
          const x1 = cx + Math.cos(startAngle) * r;
          const y1 = cy + Math.sin(startAngle) * r;
          const x2 = cx + Math.cos(endAngle) * r;
          const y2 = cy + Math.sin(endAngle) * r;
          const large = p.end - p.start > 0.5 ? 1 : 0;
          const colorVar = [
            "--color-phase-menstrual",
            "--color-phase-follicular",
            "--color-phase-ovulation",
            "--color-phase-luteal",
          ][i];
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`}
              fill="none"
              stroke={`var(${colorVar})`}
              strokeWidth={i === activeIndex ? 6 : 3}
              strokeLinecap="round"
              opacity={i === activeIndex ? 1 : 0.45}
            />
          );
        })}
        <circle cx={dotX} cy={dotY} r="6" fill="var(--color-iksir-gold)" />
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          className="font-display"
          fontSize="22"
          fill="var(--color-iksir-forest)"
        >
          28
        </text>
        <text
          x={cx}
          y={cy + 16}
          textAnchor="middle"
          fontSize="9"
          fill="var(--color-iksir-muted)"
          fontFamily="monospace"
          letterSpacing="2"
        >
          DAYS
        </text>
      </svg>
      <p className="mt-2 font-mono-data text-[10px] uppercase tracking-[0.2em] text-iksir-muted">
        {phaseCount} phases · synced
      </p>
    </div>
  );
}
