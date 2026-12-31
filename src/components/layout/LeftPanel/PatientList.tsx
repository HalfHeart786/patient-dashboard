import type { Patient } from "../../../types/patient";
import PatientItem from "./PatientItem";

interface PatientListProps{
  patients: Patient[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function PatientList({
  patients, activeIndex, onSelect
}: PatientListProps) {
  return (
    <ul className="h-full flex flex-col min-h-0 overflow-y-auto">
        {patients.map((patient, index) =>
          <PatientItem
            key={patient.name}
            patient={patient}
            isActive={index === activeIndex}
            onClick={() => onSelect(index)}
            index={index}
          />
        )}
    </ul>
  );
}