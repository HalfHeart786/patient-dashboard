import TrendLabel from "./TrendLabel";
import type { DiagnosisHistory } from "../../types/patient";

export default function BPTrendLegend({
  latest,
}: {
  latest?: DiagnosisHistory;
}) {
  const sys = latest?.blood_pressure.systolic;
  const dia = latest?.blood_pressure.diastolic;

  return (
    <div className="flex flex-row md:flex-col gap-4 md:gap-0 md:justify-center md:min-w-40">

      <div className="flex-1 md:flex-none md:mb-5">
        <p className="flex items-center gap-2 text-sm font-bold text-brand-primary mb-1.5">
          <span className="w-3 h-3 rounded-full bg-brand-systolic inline-block" />
          Systolic
        </p>

        <p className="text-[22px] font-extrabold text-brand-systolic leading-none mb-1">
          {sys?.value ?? "–"}
        </p>

        <TrendLabel levels={sys?.levels} />
      </div>

      <div className="hidden md:block h-px bg-brand-border my-5" />

      <div className="flex-1 md:flex-none">
        <p className="flex items-center gap-2 text-sm font-bold text-brand-primary mb-1.5">
          <span className="w-3 h-3 rounded-full bg-brand-diastolic inline-block" />
          Diastolic
        </p>

        <p className="text-[22px] font-extrabold text-brand-diastolic leading-none mb-1">
          {dia?.value ?? "–"}
        </p>

        <TrendLabel levels={dia?.levels} />
      </div>

    </div>
  );
}