interface SectionHeaderProps {
  label: string;
  className?: string;
}

export function SectionHeader({ label, className = "" }: SectionHeaderProps) {
  return (
    <div className={`mb-12 flex items-center gap-4 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-stone-300/80 to-transparent sm:max-w-[3rem] sm:flex-none" />
      <h2 className="shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-accent">
        {label}
      </h2>
      <span className="hidden h-px flex-1 bg-gradient-to-r from-stone-300/80 to-transparent sm:block" />
    </div>
  );
}
