"use client";

import { useMemo } from "react";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Founded", value: "2026" },
  { label: "Products", value: "3+" },
  { label: "Team", value: "5+" },
];

export function About() {
  const yearsSinceFounded = new Date().getFullYear() - 2023;

  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 overflow-hidden noise-overlay"
      aria-labelledby="about-heading"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-electric/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column: Content */}
          <div className="relative z-10">
            <SectionHeader
              label="01 / About"
              title="Inventing for the next billion."
              align="left"
              className="mb-10"
            />

            <div className="space-y-6 font-body text-lg text-slate-600 dark:text-brand-300 leading-relaxed">
              <p>
                Aavishkaar Labs exists at the intersection of imagination and
                engineering. We believe that the most powerful technologies are
                those that disappear into the fabric of daily life, solving
                complex problems with elegant simplicity.
              </p>
              <p>
                Our name reflects our mission. In Sanskrit,
                <span className="text-slate-950 dark:text-cyan-electric font-medium mx-1">
                  Aavishkaar
                </span>
                means invention or discovery. We take this mantle seriously,
                approaching every product as a chance to redefine what’s possible in the
                digital era.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-8 mt-12 py-8 border-y border-slate-200 dark:border-[rgba(0,229,255,0.08)]">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] tracking-widest text-slate-500 dark:text-brand-500 uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Component */}
          <div className="relative aspect-square lg:aspect-auto lg:h-[600px] flex items-center justify-center">
            {/* The Sanskrit Etymology Card: A surgical, geometric pane */}
            <div className="relative w-full max-w-md p-1 bg-white dark:bg-[#0c2244] rounded-3xl border-glow shadow-2xl dark:shadow-none overflow-hidden group">
              {/* Inner content */}
              <div className="relative z-10 bg-white dark:bg-[#081b36] rounded-[22px] p-8 lg:p-12 h-full flex flex-col justify-center">
                <div className="mb-10 inline-block">
                  <span className="font-mono text-xs text-cyan-muted dark:text-cyan-electric opacity-60">
                    Etymology / Origin
                  </span>
                  <div className="h-px w-12 bg-cyan-muted dark:bg-cyan-electric mt-2" />
                </div>

                <div className="relative">
                  <h3 className="font-display text-6xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6">
                    आविष्कार
                  </h3>
                  <div className="space-y-4">
                    <p className="font-mono text-sm tracking-wide text-slate-500 dark:text-brand-400">
                      [ āviṣkāra ] • Sanskrit
                    </p>
                    <p className="font-body text-xl text-slate-700 dark:text-brand-200 leading-tight">
                      The act of making manifest;
                      <br />
                      Invention, Innovation, Discovery.
                    </p>
                  </div>

                  {/* Decorative background element */}
                  <div className="absolute -bottom-10 -right-10 opacity-[0.03] dark:opacity-[0.07] pointer-events-none">
                    <svg width="240" height="240" viewBox="0 0 200 200">
                      <path
                        d="M20,60 L180,60 L100,160 Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" fill="none" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Background abstract geometry */}
              <div className="absolute inset-0 z-0 opacity-10">
                <svg width="100%" height="100%" viewBox="0 0 400 400">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  {/* Decorative circles / nodes */}
                  <circle cx="200" cy="80"  r="4"   fill="#00e5ff" />
                  <circle cx="310" cy="250" r="3"   fill="#facc15" />
                  <circle cx="90"  cy="250" r="3"   fill="#38bdf8" />
                </svg>
              </div>

              {/* Center label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="font-display text-5xl font-bold text-gradient opacity-30">
                  AL
                </div>
              </div>
            </div>

            {/* Floating accent nodes */}
            <div className="absolute top-10 right-0 w-24 h-24 bg-gradient-radial from-cyan-electric/10 to-transparent blur-2xl" />
            <div className="absolute -bottom-10 left-0 w-32 h-32 bg-gradient-radial from-brand-600/10 to-transparent blur-3xl opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
}
