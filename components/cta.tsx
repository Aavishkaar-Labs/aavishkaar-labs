"use client";

import Link from "next/link";
import { LogoIcon } from "@/components/logo";

export function CTA() {
  return (
    <section
      className="relative py-24 lg:py-32 overflow-hidden noise-overlay"
      aria-labelledby="cta-heading"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-100 to-slate-50 dark:from-[#030b1a] dark:via-[#0a1628] dark:to-[#030b1a]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-cyan-electric/5 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <LogoIcon
              size={64}
              className="text-cyan-muted dark:text-cyan-electric"
            />
            <div className="absolute inset-0 blur-2xl opacity-20 dark:opacity-30 bg-cyan-electric rounded-full scale-150" />
          </div>
        </div>

        <h2
          id="cta-heading"
          className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight mb-6"
        >
          Ready to Build
          <br />
          <span className="text-gradient">Something Remarkable?</span>
        </h2>

        <p className="font-body text-lg text-slate-600 dark:text-brand-300 leading-relaxed mb-10 max-w-xl mx-auto">
          Whether you want to explore our products, partner with us, or join the
          team — we&apos;d love to hear from you.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* mailto stays as <a> — not an internal Next.js route */}
          <a
            href="mailto:aavishkaarlabs@gmail.com"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full font-body font-semibold text-sm text-brand-950 bg-cyan-electric hover:bg-cyan-soft transition-all duration-300 glow-cyan"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            aavishkaarlabs@gmail.com
          </a>
          <Link
            href="#products"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-medium text-sm text-slate-600 dark:text-brand-200 border border-slate-300 dark:border-brand-600 hover:border-slate-400 dark:hover:border-brand-400 hover:text-slate-900 dark:hover:text-white transition-all duration-300"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}
