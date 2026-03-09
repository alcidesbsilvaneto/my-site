interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <span className="text-xs font-mono text-white/30 tracking-[0.2em] uppercase mb-3 block">
        {label}
      </span>
      <h2 className="text-3xl font-bold text-white tracking-tight mb-3">{title}</h2>
      {description && (
        <p className="text-white/50 max-w-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}
