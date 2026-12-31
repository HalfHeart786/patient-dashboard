import type { Patient } from '../../../types/patient';
import { FiMoreVertical, FiSearch } from "react-icons/fi";
import PatientList from './PatientList';

interface PatientListProps {
  patients: Patient[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function PatientPanel({
  patients,
  activeIndex,
  onSelect,
}: PatientListProps) {
  return (
    <aside className="flex flex-col bg-brand-white border-brand-border rounded-card shadow-card overflow-hidden h-full">

      <div className="flex items-center justify-between px-5 pt-6 pb-4 shrink-0">
        <h2 className="text-lg font-extrabold text-brand-primary">Patients</h2>
        <FiMoreVertical />
      </div>

      <div className="mx-5 mb-4 flex items-center gap-2.5 bg-brand-bg rounded-full px-4 py-2.5 shrink-0">
        <FiSearch />
        <input
          type="text"
          placeholder="Search patients…"
          className="flex-1 bg-transparent text-sm outline-none"
        />
      </div>
      <div className="flex-1 overflow-y-auto max-h-[290px] lg:max-h-[760px]">
        <PatientList patients={patients} activeIndex={activeIndex} onSelect={onSelect} />
      </div>
    </aside>
  );
}
