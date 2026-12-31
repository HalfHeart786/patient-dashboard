import { useState } from "react";
import type { DiagnosisHistory } from "../../types/patient";
import VitalGrid from "./VitalGrid";
import DiagnosticHistory from "./DiagnosticHistory";

export default function DiagnosisOverview({
  history,
}: {
  history: DiagnosisHistory[];
}) {
  const [range, setRange] = useState(6);

  return (
    <div className="bg-white p-4 rounded-card shadow-card flex flex-col gap-4">

      {/* HEADER */}
      <div className="flex justify-between">
        <h2 className="font-bold">Diagnosis Overview</h2>

        <select
          value={range}
          onChange={(e) => setRange(Number(e.target.value))}
          className="bg-[#F4F8FA] text-sm px-3 py-2 rounded-lg font-medium"
        >
          <option value={6}>6 months</option>
          <option value={8}>8 months</option>
          <option value={10}>10 months</option>
          <option value={12}>12 months</option>
        </select>
      </div>

      <DiagnosticHistory history={history} range={range} />

      <VitalGrid latest={history[history.length - 1]} />
    </div>
  );
}