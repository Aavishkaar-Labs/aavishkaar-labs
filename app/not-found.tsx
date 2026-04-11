import Link from "next/link";
import { LogoIcon } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <LogoIcon size={64} className="mx-auto mb-8 opacity-40" />
        <h1 className="font-display text-6xl font-bold text-white mb-4">404</h1>
        <p className="font-body text-lg text-brand-300 mb-8">
          This page doesn&apos;t exist yet. Maybe we should invent it.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-body font-medium text-sm text-brand-950 bg-cyan-electric hover:bg-cyan-soft transition-all duration-300"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
