interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'muted';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const variants = {
    default: 'bg-dracula-line/40 text-dracula-fg/80 border border-dracula-line',
    outline: 'border border-dracula-cyan/50 text-dracula-cyan',
    muted: 'bg-dracula-line/20 text-dracula-comment border border-dracula-line/30',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono tracking-wide ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
