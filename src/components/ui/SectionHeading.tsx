interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <span className="text-xs font-mono text-dracula-pink tracking-[0.2em] uppercase mb-3 block">
        {label}
      </span>
      <h2 className="text-3xl font-bold text-dracula-fg tracking-tight mb-3">{title}</h2>
      {description && (
        <p className="text-dracula-comment max-w-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}
