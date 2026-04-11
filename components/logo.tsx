import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoIconProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

/**
 * Standalone icon mark — "The Circuit Tree" (Concept 3).
 * A single root node (Aavishkaar Labs) branches upward into products,
 * evoking a circuit schematic and organic growth simultaneously.
 *
 * Uses `currentColor` throughout so the icon inherits its color from
 * whatever `text-*` class is applied by the parent or via className.
 *
 * @example dark theme (default on this site):
 *   <LogoIcon size={40} className="text-cyan-electric" />
 *
 * @example light theme:
 *   <LogoIcon size={40} className="text-brand-900 dark:text-cyan-electric" />
 */
export function LogoIcon({
  className,
  size = 40,
  animated = false,
}: LogoIconProps) {
  // Preserve the original 180 × 210 aspect ratio
  const width = Math.round(size * (180 / 210));

  return (
    <svg
      width={width}
      height={size}
      viewBox="0 0 180 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(animated && "animate-float", className)}
      aria-hidden="true"
    >
      {/* Trunk — vertical main stem */}
      <line
        x1="90" y1="190" x2="90" y2="90"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Branch level 1 */}
      <path d="M90 140 H55"  stroke="currentColor" strokeWidth="2"   strokeLinecap="round" opacity="0.6" />
      <path d="M90 140 H125" stroke="currentColor" strokeWidth="2"   strokeLinecap="round" opacity="0.6" />

      {/* Branch level 2 */}
      <path d="M90 110 H45"  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <path d="M90 110 H135" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />

      {/* Branch level 3 — top diagonal spread */}
      <path d="M90 90 L50 60"  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
      <path d="M90 90 L90 55"  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
      <path d="M90 90 L130 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />

      {/* Terminal nodes — product endpoints */}
      <circle cx="55"  cy="140" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="55"  cy="140" r="3" fill="currentColor" opacity="0.6" />

      <circle cx="125" cy="140" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="125" cy="140" r="3" fill="currentColor" opacity="0.6" />

      <circle cx="45"  cy="110" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="45"  cy="110" r="3" fill="currentColor" opacity="0.5" />

      <circle cx="135" cy="110" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="135" cy="110" r="3" fill="currentColor" opacity="0.5" />

      <circle cx="50"  cy="60"  r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="50"  cy="60"  r="2.5" fill="currentColor" opacity="0.4" />

      <circle cx="90"  cy="55"  r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="90"  cy="55"  r="2.5" fill="currentColor" opacity="0.4" />

      <circle cx="130" cy="60"  r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="130" cy="60"  r="2.5" fill="currentColor" opacity="0.4" />

      {/* Root node — Aavishkaar Labs origin point */}
      <circle cx="90" cy="190" r="14" fill="currentColor" />
      <text
        x="90"
        y="195"
        fontSize="12"
        fontWeight="800"
        fill="white"
        textAnchor="middle"
        dominantBaseline="auto"
      >
        A
      </text>
    </svg>
  );
}

interface LogoFullProps {
  className?: string;
  height?: number;
}

/**
 * Full logo lockup: Circuit Tree icon + "Aavishkaar / Labs" wordmark.
 * Wraps in a Next.js Link so the logo always navigates home correctly.
 */
export function LogoFull({ className, height = 40 }: LogoFullProps) {
  const iconSize = height;
  const fontSize = height * 0.5;
  const labsSize = height * 0.28;

  return (
    <Link
      href="/"
      className={cn("flex items-center gap-3 group", className)}
      aria-label="Aavishkaar Labs — Home"
    >
      <LogoIcon size={iconSize} className="text-light-cyan dark:text-cyan-electric" />
      <div className="flex flex-col">
        <span
          className="font-display font-bold tracking-tight text-light-heading dark:text-white leading-none"
          style={{ fontSize: `${fontSize}px` }}
        >
          Aavishkaar
        </span>
        <span
          className="font-body font-light tracking-[0.3em] text-light-muted dark:text-brand-300 uppercase leading-none mt-0.5"
          style={{ fontSize: `${labsSize}px` }}
        >
          Labs
        </span>
      </div>
    </Link>
  );
}
