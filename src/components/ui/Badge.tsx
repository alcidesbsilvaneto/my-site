interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'muted';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const variants = {
    default: 'bg-white/10 text-white/80 border border-white/10',
    outline: 'border border-white/20 text-white/60',
    muted: 'bg-white/5 text-white/40 border border-white/5',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono tracking-wide ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
