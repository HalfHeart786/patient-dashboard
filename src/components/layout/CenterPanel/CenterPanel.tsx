import type { Patient } from "../../../types/patient";
import DiagnosisOverview from "../../dashboard/DiagnosisOverview";
import DiagnosticTable from "../../dashboard/DiagnosticTable";

export default function CenterPanel({
  patient,
}: {
  patient: Patient;
}) {
  return (
    <main className="h-full min-h-0 flex flex-col gap-4 rounded-card shadow-card overflow-hidden">

      <DiagnosisOverview history={patient.diagnosis_history} />

      <DiagnosticTable items={patient.diagnostic_list} />

    </main>
  );
}