import type { SVGProps } from "react";

/**
 * Three geometric icons derived from the IKSIR tessellation, each tied to a
 * GlowSync™ pathway:
 *   - hexagon → The Engine
 *   - lattice → The Matrix
 *   - circle  → The Balance
 */
export type GeometricIconName = "hexagon" | "lattice" | "circle";

export function GeometricIcon({
  name,
  className,
  ...rest
}: { name: GeometricIconName; className?: string } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case "hexagon":
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          className={className}
          {...rest}
        >
          <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" />
          <polygon points="32,14 48,23 48,41 32,50 16,41 16,23" />
          <line x1="32" y1="14" x2="32" y2="50" />
          <line x1="16" y1="23" x2="48" y2="41" />
          <line x1="48" y1="23" x2="16" y2="41" />
        </svg>
      );
    case "lattice":
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          className={className}
          {...rest}
        >
          <rect x="6" y="6" width="52" height="52" />
          <line x1="6" y1="6" x2="58" y2="58" />
          <line x1="58" y1="6" x2="6" y2="58" />
          <rect
            x="18"
            y="18"
            width="28"
            height="28"
            transform="rotate(45 32 32)"
          />
          <circle cx="32" cy="32" r="6" />
        </svg>
      );
    case "circle":
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          className={className}
          {...rest}
        >
          <circle cx="32" cy="32" r="26" />
          <circle cx="32" cy="32" r="18" />
          <circle cx="32" cy="32" r="10" />
          <line x1="6" y1="32" x2="58" y2="32" />
          <line x1="32" y1="6" x2="32" y2="58" />
        </svg>
      );
  }
}
