import Link from "next/link";
import { LogoIcon } from "@/components/logo";

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay"
      aria-labelledby="hero-heading"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Subtle grid — nearly invisible on both modes */}
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40 dark:opacity-40" />

        {/* Radial glows — light: sky tint, dark: brand navy */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-sky-100/60 via-transparent to-transparent dark:from-brand-700/20 dark:via-transparent dark:to-transparent" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-cyan-electric/5 via-transparent to-transparent" />

        {/* Decorative geometric lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" aria-hidden="true">
          <line x1="0"   y1="0"   x2="100%" y2="100%" stroke="#00e5ff" strokeWidth="1" />
          <line x1="100%" y1="0" x2="0"     y2="100%" stroke="#00e5ff" strokeWidth="1" />
          <line x1="50%"  y1="0" x2="50%"   y2="100%" stroke="#00e5ff" strokeWidth="0.5" />
          <line x1="0"    y1="50%" x2="100%" y2="50%" stroke="#00e5ff" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center py-32 lg:py-40">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#081b36] border border-slate-200 dark:border-[rgba(0,229,255,0.08)] mb-10 animate-fade-in shadow-sm dark:shadow-none">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-muted dark:bg-cyan-electric animate-pulse" />
          <span className="font-mono text-xs tracking-wider text-slate-500 dark:text-brand-300 uppercase">
            Building the Future
          </span>
        </div>

        {/* Logo icon — large hero display */}
        <div className="flex justify-center mb-10 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <div className="relative">
            <LogoIcon size={96} animated className="text-cyan-muted dark:text-cyan-electric" />
            {/* Glow behind icon */}
            <div className="absolute inset-0 blur-3xl opacity-10 dark:opacity-20 bg-cyan-electric rounded-full scale-150" />
          </div>
        </div>

        {/* Headline */}
        <h1
          id="hero-heading"
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="text-slate-900 dark:text-white">Where Ideas</span>
          <br />
          <span className="text-gradient">Become Inventions</span>
        </h1>

        {/* Sub-headline */}
        <p
          className="max-w-2xl mx-auto font-body text-lg md:text-xl text-slate-600 dark:text-brand-300 leading-relaxed mb-10 animate-fade-up"
          style={{ animationDelay: "0.35s" }}
        >
          Aavishkaar Labs is a technology studio building the next generation of
          digital products. From concept to scale — we invent, build, and launch.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          <Link
            href="#products"
            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-semibold text-sm text-brand-950 bg-cyan-electric hover:bg-cyan-soft transition-all duration-300 glow-cyan"
          >
            Explore Our Products
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            href="#about"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-medium text-sm text-slate-600 dark:text-brand-200 border border-slate-300 dark:border-brand-600 hover:border-slate-400 dark:hover:border-brand-400 hover:text-slate-900 dark:hover:text-white transition-all duration-300"
          >
            Learn More
          </Link>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in"
          style={{ animationDelay: "1s" }}
        >
          <span className="font-mono text-[10px] tracking-widest text-slate-400 dark:text-brand-500 uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-slate-300 dark:from-brand-500 to-transparent" />
        </div>
      </div>
    </section>
  );
}
