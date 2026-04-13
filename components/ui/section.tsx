import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Removes the default vertical padding so the section can hug the next. */
  bare?: boolean;
  /** Render the geometric tessellation pattern as a soft background texture
   *  (8% opacity) per the brand brief. */
  pattern?: boolean;
};

/**
 * Section — wraps a homepage block with consistent vertical rhythm
 * (80–120px padding per the brief), optional pattern overlay, and a
 * standard container width.
 */
export function Section({
  id,
  children,
  className,
  bare,
  pattern,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative ${bare ? "" : "iksir-section"} ${className ?? ""}`}
    >
      {pattern && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 iksir-pattern opacity-[0.06]"
        />
      )}
      <div className="iksir-container relative">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono-data text-[11px] uppercase tracking-[0.22em] text-iksir-gold">
      {children}
    </p>
  );
}

export function DisplayHeading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag
      className={`font-display text-4xl leading-[1.05] text-iksir-forest md:text-6xl ${className ?? ""}`}
    >
      {children}
    </Tag>
  );
}
