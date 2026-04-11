import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-16 lg:mb-20",
        align === "center" && "text-center",
        className
      )}
    >
      <span className="inline-block font-mono text-xs tracking-[0.2em] text-cyan-muted dark:text-cyan-electric uppercase mb-4">
        {label}
      </span>
      <div
        className={cn(
          "glow-line w-12 mb-6",
          align === "center" ? "mx-auto" : ""
        )}
      />
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl font-body text-lg text-slate-600 dark:text-brand-300 leading-relaxed mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
