import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Header } from './components/Header';
import { PatientPortal } from './components/PatientPortal';
import { DoctorDashboard } from './components/DoctorDashboard';
import {
  ActiveSpace,
  Appointment,
  AppointmentStatus,
  Language,
} from './types/clinic';
import {
  loadAppointments,
  loadDoctorSession,
  resetSeedAppointments,
  saveAppointments,
  saveDoctorSession,
} from './utils/storage';

export default function App() {
  const [language, setLanguage] = useState<Language>(Language.AR);
  const [activeSpace, setActiveSpace] = useState<ActiveSpace>(ActiveSpace.PATIENT);
  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    loadAppointments()
  );
  const [isDoctorAuthenticated, setIsDoctorAuthenticated] = useState<boolean>(() =>
    loadDoctorSession()
  );

  // Sync document direction & language dynamically when toggling AR / FR
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === Language.AR ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    saveAppointments(appointments);
  }, [appointments]);

  const handleSelectSpace = useCallback((space: ActiveSpace) => {
    setActiveSpace(space);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleScrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCompleteBooking = useCallback((newAppointment: Appointment) => {
    setAppointments((prev) => [newAppointment, ...prev]);
  }, []);

  const handleUpdateAppointmentStatus = useCallback(
    (id: string, nextStatus: AppointmentStatus) => {
      setAppointments((prev) =>
        prev.map((apt) =>
          apt.id === id ? { ...apt, appointmentStatus: nextStatus } : apt
        )
      );
    },
    []
  );

  const handleResetDemoData = useCallback(() => {
    const fresh = resetSeedAppointments();
    setAppointments(fresh);
  }, []);

  const handleDoctorLogin = useCallback(() => {
    setIsDoctorAuthenticated(true);
    saveDoctorSession(true);
  }, []);

  const handleDoctorLogout = useCallback(() => {
    setIsDoctorAuthenticated(false);
    saveDoctorSession(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#030a1c] text-white flex flex-col">
        <Header
          activeSpace={activeSpace}
          language={language}
          onChangeLanguage={setLanguage}
          onSelectSpace={handleSelectSpace}
          onScrollToSection={handleScrollToSection}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activeSpace === ActiveSpace.PATIENT ? (
              <motion.div
                key="patient-space"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <PatientPortal
                  language={language}
                  appointments={appointments}
                  onCompleteBooking={handleCompleteBooking}
                  onGoToDoctor={() => handleSelectSpace(ActiveSpace.DOCTOR)}
                  onScrollToSection={handleScrollToSection}
                />
              </motion.div>
            ) : (
              <motion.div
                key="doctor-space"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <DoctorDashboard
                  language={language}
                  isAuthenticated={isDoctorAuthenticated}
                  appointments={appointments}
                  onLogin={handleDoctorLogin}
                  onLogout={handleDoctorLogout}
                  onUpdateStatus={handleUpdateAppointmentStatus}
                  onResetDemoData={handleResetDemoData}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
