import { useState, useEffect } from 'react';
import type { Patient } from '../types/patient';
import { getPatients } from '../api/services/apiService';
import TopNav from '../components/layout/Nav/TopNav';
import PatientPanel from '../components/layout/LeftPanel/PatientPanel';
import ProfilePanel from '../components/layout/RightPanel/ProfilePanel';
import CenterPanel from '../components/layout/CenterPanel/CenterPanel';
import LoadingSpinner from '../components/ui/LoadingSpinner';

export default function DashboardPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    getPatients()
      .then((data) => {
        setPatients(data);

        const idx = data.findIndex((p) =>
          p.name.toLowerCase().includes("jessica taylor")
        );

        setActiveIndex(idx >= 0 ? idx : 0);
      })
      .finally(() => setIsLoading(false));
  }, []);


  const activePatient = patients[activeIndex] ?? null;

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg font-sans">
      <TopNav />

      {isLoading ? (
        <LoadingSpinner label="Fetching patient data…" />
      ) : !activePatient ? (
        <div className="flex-1 flex items-center justify-center">
          <p>No patient data found</p>
        </div>
      ) : (

        <div className="flex-1 flex flex-col lg:grid lg:grid-cols-[280px_1fr_320px] gap-4 p-4 lg:pb-3" >

          <PatientPanel
            patients={patients}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
          <CenterPanel patient={activePatient} />
          <ProfilePanel patient={activePatient} />

        </div>
      )}
      <footer className="h-3 bg-gray-200" />
    </div>
  );
}
