import type { DiagnosisHistory } from "../../types/patient";
import BPTrendLegend from "./BPTrendLegend";
import DiagnosisChart from "./DiagnosisChart";

export default function DiagnosticHistory({
  history,
  range,
}: {
  history: DiagnosisHistory[];
  range: number;
}) {
  const sliced = history.slice(-range);
  const labels  = sliced.map((h) => `${h.month.slice(0, 3)}, ${h.year}`);
  const sysVals = sliced.map((h) => h.blood_pressure.systolic.value);
  const diaVals = sliced.map((h) => h.blood_pressure.diastolic.value);

  const latest = history[history.length - 1];

  return (
    <div className="bg-brand-white rounded-card shadow-card p-6">

      <div className="flex flex-col md:flex-row gap-6">

        <DiagnosisChart
          labels={labels}
          sysVals={sysVals}
          diaVals={diaVals}
        />

        <BPTrendLegend latest={latest} />

      </div>
    </div>
  );
}