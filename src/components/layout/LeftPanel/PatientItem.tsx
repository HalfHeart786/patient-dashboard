import type { Patient } from "../../../types/patient";

interface PatientItemProps {
  patient: Patient;
  isActive: boolean;
  onClick: () => void;
  index: number;
}

export default function PatientItem({
  patient,
  isActive,
  onClick,
  index,
}: PatientItemProps ) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-5 py-3.5 transition-colors border-b border-brand-row-border text-left
                    ${isActive
          ? 'bg-brand-accent'
          : 'hover:bg-brand-bg'
        }`}
    >
      <img
        src={patient.profile_picture || `https://i.pravatar.cc/44?img=${index + 1}`}
        alt={patient.name}
        className="w-11 h-11 rounded-full object-cover shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-bold truncate ${isActive ? 'text-white' : 'text-brand-primary'}`}>
          {patient.name}
        </p>
        <p className={`text-xs mt-0.5 ${isActive ? 'text-white/80' : 'text-brand-secondary'}`}>
          {patient.gender} · {patient.age}
        </p>
      </div>
      <span className={`text-lg font-bold tracking-widest shrink-0 ${isActive ? 'text-white/70' : 'text-brand-light'}`}>
        ···
      </span>
    </button>
  );
}