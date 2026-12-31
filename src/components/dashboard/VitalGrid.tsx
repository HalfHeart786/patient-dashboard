import VitalCard from "./VitalCard";
import type { DiagnosisHistory } from "../../types/patient";

export default function VitalGrid({
  latest,
}: {
  latest?: DiagnosisHistory;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

      <VitalCard
        label="Respiratory Rate"
        value={latest?.respiratory_rate.value}
        unit="bpm"
        levels={latest?.respiratory_rate.levels}
        iconSrc="https://img.icons8.com/color/96/lungs.png"
        bgClass="bg-[#E0F7FA]"
      />

      <VitalCard
        label="Temperature"
        value={latest?.temperature.value}
        unit="°F"
        levels={latest?.temperature.levels}
        iconSrc="https://img.icons8.com/color/96/thermometer.png"
        bgClass="bg-[#FFE0E6]"
      />

      <VitalCard
        label="Heart Rate"
        value={latest?.heart_rate.value}
        unit="bpm"
        levels={latest?.heart_rate.levels}
        iconSrc="https://img.icons8.com/color/96/heart-with-pulse.png"
        bgClass="bg-[#FFECEC]"
      />

    </div>
  );
}