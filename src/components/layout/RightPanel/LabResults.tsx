import { FiDownload } from "react-icons/fi";

export default function LabResults({
  results,
}: {
  results: string[];
}) {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto divide-y max-h-[200px] divide-brand-row-border">

      {results.length === 0 ? (
        <p className="text-sm text-brand-light py-4">
          No lab results available.
        </p>
      ) : (
        results.map((r, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-3"
          >
            <span className="text-sm font-semibold text-brand-primary">
              {r}
            </span>

            <button
              aria-label={`Download ${r}`}
              className="text-brand-secondary hover:text-brand-accent transition-colors p-1"
            >
              <FiDownload />
            </button>
          </div>
        ))
      )}

    </div>
  );
}