"use client";

import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

interface Product {
  name: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;
  href: string;
  status: "live" | "beta" | "alpha" | "lab";
}

const statusConfig = {
  live: { label: "Live", dotColor: "bg-cyan-electric" },
  beta: { label: "Beta", dotColor: "bg-amber-vibrant" },
  alpha: { label: "Alpha", dotColor: "bg-brand-500" },
  lab: { label: "In Lab", dotColor: "bg-brand-700" },
};

const products: Product[] = [
  {
    name: "Dekodd",
    tagline: "Intelligent Wealth Management",
    description:
      "A personal finance ecosystem that understands your goals. Dekodd combines behavioral science with machine learning to automate wealth building.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
    ),
    accentColor: "#00e5ff",
    href: "#dekodd",
    status: "lab",
  },
  // Add more products here as needed
];

export function Products() {
  return (
    <section
      id="products"
      className="relative py-24 lg:py-32 overflow-hidden noise-overlay"
      aria-labelledby="products-heading"
    >
      {/* Background accent — light: subtle slate, dark: navy gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-100/50 to-slate-50 dark:from-[#030b1a] dark:via-[#081b36]/30 dark:to-[#030b1a]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="02 / Portfolio"
          title="Designed to empower."
          description="We focus on utilities that simplify complexity. Each product in our lab is built with the singular goal of making life measurably better."
        />

        <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
          {products.map((product, i) => (
            <article
              key={product.name}
              className={cn(
                "group relative rounded-2xl bg-white dark:bg-[#0c2244] border-glow border-glow-hover p-8 lg:p-10",
                "transition-all duration-500 w-full max-w-xl",
                "shadow-sm dark:shadow-none",
              )}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="relative z-10">
                {/* Icon + Status */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className="p-3 rounded-xl border border-slate-200 dark:border-[rgba(0,229,255,0.08)]"
                    style={{ color: product.accentColor }}
                  >
                    {product.icon}
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-[#081b36] border border-slate-200 dark:border-[rgba(0,229,255,0.08)]">
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        statusConfig[product.status].dotColor,
                      )}
                    />
                    <span className="font-mono text-[10px] tracking-wider text-slate-500 dark:text-brand-400 uppercase">
                      {statusConfig[product.status].label}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-1">
                  {product.name}
                </h3>
                <p
                  className="font-mono text-xs tracking-wide mb-4"
                  style={{ color: product.accentColor }}
                >
                  {product.tagline}
                </p>
                <p className="font-body text-sm text-slate-600 dark:text-brand-300 leading-relaxed">
                  {product.description}
                </p>

                {/* Footer */}
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-[rgba(0,229,255,0.08)]">
                  <span className="font-body text-sm text-slate-400 dark:text-brand-400 italic">
                    More details coming soon — stay tuned.
                  </span>
                </div>
              </div>

              {/* Hover background effect — Dark only */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-cyan-electric/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
