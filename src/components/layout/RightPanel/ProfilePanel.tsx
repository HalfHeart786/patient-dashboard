import {
  FiCalendar,
  FiPhone,
  FiUser,
  FiShield,
  FiAlertCircle,
} from "react-icons/fi";

import type { Patient } from '../../../types/patient';
import LabResults from "./LabResults";

interface ProfilePanelProps {
  patient: Patient;
}

function formatDOB(dob: string): string {
  return new Date(dob).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

const DETAIL_ICON_CLASS =
  'w-9 h-9 rounded-full bg-brand-bg flex items-center justify-center shrink-0 text-brand-primary';

export default function ProfilePanel({ patient }: ProfilePanelProps) {

  return (
    <aside className="h-full min-h-0 bg-brand-white border-t lg:border-t-0 lg:border-l border-brand-border flex flex-col rounded-card shadow-card overflow-hidden">

      {/* ── Patient Profile ─────────────────────── */}
      <div className="flex flex-col items-center px-5 pt-7 pb-5 border-b border-brand-row-border shrink-0">
        <img
          src={patient.profile_picture || 'https://i.pravatar.cc/200?img=5'}
          alt={patient.name}
          className="w-48 h-48 rounded-full object-cover border-4 border-brand-bg shadow-card mb-4"
        />
        <h3 className="text-xl font-extrabold text-brand-primary text-center mb-5">
          {patient.name}
        </h3>

        <ul className="w-full space-y-4">
          {/* Date of birth */}
          <li className="flex items-center gap-3">
            <span className={DETAIL_ICON_CLASS}>
              <FiCalendar />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-brand-secondary uppercase tracking-wide">Date of Birth</p>
              <p className="text-sm font-bold text-brand-primary">{formatDOB(patient.date_of_birth)}</p>
            </div>
          </li>

          {/* Gender */}
          <li className="flex items-center gap-3">
            <span className={DETAIL_ICON_CLASS}>
              <FiUser />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-brand-secondary uppercase tracking-wide">Gender</p>
              <p className="text-sm font-bold text-brand-primary">{patient.gender}</p>
            </div>
          </li>

          {/* Contact */}
          <li className="flex items-center gap-3">
            <span className={DETAIL_ICON_CLASS}>
              <FiPhone/>
            </span>
            <div>
              <p className="text-[11px] font-semibold text-brand-secondary uppercase tracking-wide">Contact Info</p>
              <p className="text-sm font-bold text-brand-primary">{patient.phone_number}</p>
            </div>
          </li>

          {/* Emergency contact */}
          <li className="flex items-center gap-3">
            <span className={DETAIL_ICON_CLASS}>
              <FiAlertCircle />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-brand-secondary uppercase tracking-wide">Emergency Contact</p>
              <p className="text-sm font-bold text-brand-primary">{patient.emergency_contact}</p>
            </div>
          </li>

          {/* Insurance */}
          <li className="flex items-center gap-3">
            <span className={DETAIL_ICON_CLASS}>
              <FiShield />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-brand-secondary uppercase tracking-wide">Insurance Provider</p>
              <p className="text-sm font-bold text-brand-primary">{patient.insurance_type}</p>
            </div>
          </li>
        </ul>

        <button className="mt-5 w-full py-3 rounded-full bg-brand-accent hover:bg-brand-accent-hov text-white text-sm font-bold transition-colors">
          Show All Information
        </button>
      </div>

      {/* ── Lab Results (scrollable) ─────────────── */}
      <div className="flex flex-col overflow-hidden flex-1 min-h-0 px-5 pt-5">
        <h3 className="text-base font-extrabold text-brand-primary mb-4 shrink-0">Lab Results</h3>

        <LabResults results={patient.lab_results} />
      </div>

    </aside>
  );
}
