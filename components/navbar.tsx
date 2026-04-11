"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LogoFull } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About",    href: "#about"    },
  { label: "Products", href: "#products" },
  { label: "Features", href: "#features" },
  { label: "Contact",  href: "#contact"  },
] as const;

export function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/90 dark:bg-[#030b1a]/80 backdrop-blur-xl border-b border-light-border dark:border-[rgba(0,229,255,0.08)] shadow-sm dark:shadow-lg dark:shadow-black/10"
          : "bg-transparent"
      )}
      role="banner"
    >
      <nav
        className="mx-auto max-w-7xl flex items-center justify-between px-6 lg:px-8 h-16 lg:h-20"
        aria-label="Primary navigation"
      >
        <LogoFull height={36} />

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="relative font-body text-sm text-light-body dark:text-brand-200 hover:text-light-heading dark:hover:text-white transition-colors duration-300 py-2 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-light-cyan dark:bg-cyan-electric group-hover:w-full transition-all duration-300" />
              </Link>
            </li>
          ))}

          <li><ThemeToggle /></li>

          <li>
            {/* Primary CTA: gradient in light, solid cyan in dark */}
            <Link
              href="#contact"
              className="font-body text-sm font-medium px-5 py-2.5 rounded-full text-white bg-gradient-to-r from-light-cyan to-light-blue dark:bg-none dark:bg-cyan-electric/10 dark:text-cyan-electric hover:opacity-90 dark:hover:bg-cyan-electric/20 transition-all duration-300"
            >
              Get in Touch
            </Link>
          </li>
        </ul>

        {/* Mobile: theme toggle + burger */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            <span className={cn("w-5 h-px bg-light-muted dark:bg-brand-200 transition-all duration-300", mobileOpen && "rotate-45 translate-y-[4px]")} />
            <span className={cn("w-5 h-px bg-light-muted dark:bg-brand-200 transition-all duration-300", mobileOpen && "-rotate-45 -translate-y-[3px]")} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-400",
          "bg-white/95 dark:bg-[#030b1a]/95 backdrop-blur-xl",
          "border-t border-light-border dark:border-[rgba(0,229,255,0.08)]",
          mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        )}
        aria-hidden={!mobileOpen}
      >
        <ul className="px-6 py-6 space-y-4" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block font-body text-light-body dark:text-brand-200 hover:text-light-heading dark:hover:text-white transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="#contact"
              className="block text-center font-body text-sm font-medium px-5 py-3 rounded-full text-white bg-gradient-to-r from-light-cyan to-light-blue dark:bg-none dark:bg-cyan-electric/10 dark:text-cyan-electric dark:border dark:border-cyan-electric/20"
              onClick={() => setMobileOpen(false)}
            >
              Get in Touch
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
