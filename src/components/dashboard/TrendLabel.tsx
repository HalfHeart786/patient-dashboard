export default function TrendLabel({
  levels,
}: {
  levels?: string;
}) {
  if (!levels) return null;

  const l = levels.toLowerCase();

  let arrow = "→";
  if (l.includes("high") || l.includes("above")) arrow = "↑";
  if (l.includes("low") || l.includes("below")) arrow = "↓";

  return (
    <span className="flex items-center gap-1 text-sm text-brand-secondary">
      <span className="text-xs">{arrow}</span>
      {levels}
    </span>
  );
}