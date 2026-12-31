import type { Diagnostic } from "../../types/patient";
import StatusBadge from "../ui/StatusBadge";

export default function DiagnosticTable({
  items,
}: {
  items: Diagnostic[];
}) {
  return (
    <div className="bg-brand-white rounded-card shadow-card p-4 lg:p-6 flex flex-col h-full min-h-0">
      <h2 className="text-lg font-extrabold text-brand-primary mb-4">Diagnostic List</h2>

      <div className="flex-1 min-h-0 overflow-y-auto max-h-55 rounded-lg border border-brand-row-border">
        <table className="w-full border-collapse text-sm min-w-120">
          <thead className="sticky top-0 z-10">
            <tr>
              <th className="text-left font-bold text-brand-primary px-4 py-3 bg-brand-bg rounded-l-lg">
                Problem / Diagnosis
              </th>
              <th className="text-left font-bold text-brand-primary px-4 py-3 bg-brand-bg">
                Description
              </th>
              <th className="text-left font-bold text-brand-primary px-4 py-3 bg-brand-bg rounded-r-lg">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-row-border">
            {items.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center text-brand-light py-8">
                  No diagnostic data available
                </td>
              </tr>
            ) : (
              items.map((item, i) => (
                <tr key={i} className="align-middle">
                  <td className="px-4 py-3.5 font-bold text-brand-primary">{item.name}</td>
                  <td className="px-4 py-3.5 text-brand-secondary">{item.description}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}