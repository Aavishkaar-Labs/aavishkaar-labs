"use client";

import { useMemo } from "react";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

interface Feature {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const features: Feature[] = [
  {
    number: "01",
    title: "Surgical Precision",
    description: "Every pixel and line of code is intentional. We build with a focus on performance, security, and long-term scalability.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "User-Centric Philosophy",
    description: "We start with the human experience. If it doesn't solve a real problem or spark joy, it doesn't belong in our laboratory.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Rapid Prototyping",
    description: "We iterate fast. By moving from idea to interactive prototype in days, we drastically reduce the cost of discovery.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Data Integrity",
    description: "Privacy isn't a feature; it's a fundamental right. Our products are engineered with zero-trust architecture from day one.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Global Scalability",
    description: "We build for everyone. Our infrastructure handles millions of requests while maintaining sub-millisecond latency globally.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A8.953 8.953 0 0 1 21 12c0 .77-.097 1.516-.28 2.225m-15.406-6.643A8.953 8.953 0 0 0 3 12c0 .77.097 1.516.28 2.225m17.44 0a8.96 8.96 0 0 1-1.284 3.203m-15.44 0a8.96 8.96 0 0 0 1.284 3.203" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Ecosystem Synergy",
    description: "Our products aren't silos. They work together seamlessly, creating a unified digital layer for your life and work.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 11.25a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 14.25a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5Z" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative py-24 lg:py-32 overflow-hidden noise-overlay"
      aria-labelledby="features-heading"
    >
      {/* Background — light: clean white gradient, dark: navy */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-slate-100/20 dark:from-[#030b1a] dark:to-[#081b36]/20" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-gradient-radial from-cyan-electric/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="03 / Philosophy"
          title="The Lab Standards."
          description="We hold ourselves to a ridiculous standard of quality. If it's not world-class, it shouldn't be under the Aavishkaar mantle."
        />

        {/* gap-px grid: the parent background fills the 1px gap between cells */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-[rgba(0,229,255,0.08)] rounded-2xl overflow-hidden border border-slate-200 dark:border-[rgba(0,229,255,0.08)]">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="group bg-white dark:bg-[#030b1a] hover:bg-slate-50 dark:hover:bg-[#081b36]/50 transition-colors duration-500 p-8 lg:p-10 relative"
            >
              {/* Number */}
              <span className="font-mono text-[11px] tracking-widest text-slate-300 dark:text-brand-600 absolute top-8 right-8 lg:top-10 lg:right-10">
                {feature.number}
              </span>

              {/* Icon */}
              <div className="text-cyan-muted dark:text-cyan-electric mb-5 opacity-70 group-hover:opacity-100 transition-opacity">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-sm text-slate-600 dark:text-brand-300 leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
