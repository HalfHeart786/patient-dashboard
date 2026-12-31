type BadgeVariant = 'normal' | 'observation' | 'cured' | 'default';

function getVariant(status: string): BadgeVariant {
  const s = status.toLowerCase();
  if (s.includes('normal'))                              return 'normal';
  if (s.includes('observation') || s.includes('monitor')) return 'observation';
  if (s.includes('cured') || s.includes('recovered'))    return 'cured';
  return 'default';
}

const variantClasses: Record<BadgeVariant, string> = {
  normal:      'bg-badge-normal-bg text-badge-normal-tx',
  observation: 'bg-badge-obs-bg   text-badge-obs-tx',
  cured:       'bg-badge-cured-bg text-badge-cured-tx',
  default:     'bg-badge-def-bg   text-badge-def-tx',
};

export default function StatusBadge({ status }: { status: string }) {
  const variant = getVariant(status);
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${variantClasses[variant]}`}>
      {status}
    </span>
  );
}
