export default function LoadingSpinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 bg-brand-bg">
      <span className="block w-10 h-10 rounded-full border-[3px] border-brand-border border-t-brand-accent animate-spin" />
      <p className="text-sm font-semibold text-brand-secondary">{label}</p>
    </div>
  );
}
