interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="flex items-center gap-3 mb-2.5">
        <span className="font-mono text-xs font-medium text-cyan-400 tabular-nums">
          {index}.
        </span>
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-r from-cyan-400/80 via-blue-500/60 to-transparent"
        />
      </div>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
