import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { ActiveSpace, Language } from '../types/clinic';
import { CLINIC_INFO } from '../data/clinicData';
import { ToothLogoIcon } from './DentalIcons';

interface HeaderProps {
  activeSpace: ActiveSpace;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSelectSpace: (space: ActiveSpace) => void;
  onScrollToSection: (sectionId: string) => void;
}

const LABELS = {
  [Language.AR]: {
    home: 'الرئيسية',
    services: 'خدماتنا',
    booking: 'احجز موعداً',
    doctorSpace: 'مساحة الطبيب',
    patientSpace: 'مساحة الزبائن',
    navAria: 'التنقل الرئيسي',
    langAria: 'تغيير اللغة',
  },
  [Language.FR]: {
    home: 'Accueil',
    services: 'Nos Services',
    booking: 'Rendez-vous',
    doctorSpace: 'Espace docteur',
    patientSpace: 'Espace patient',
    navAria: 'Navigation principale',
    langAria: 'Changer de langue',
  },
  [Language.KAB]: {
    home: 'Agejdan',
    services: 'Imeẓla-nneɣ',
    booking: 'Ṭṭef ttiɛad',
    doctorSpace: 'Tallunt n umejjay',
    patientSpace: 'Tallunt n yimuḍan',
    navAria: 'Asileɣ agejdan',
    langAria: 'Beddel tutlayt',
  },
};

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: Language.FR, label: 'Français' },
  { code: Language.KAB, label: 'Taqbaylit' },
  { code: Language.AR, label: 'العربية' },
];

export function Header({
  activeSpace,
  language,
  onChangeLanguage,
  onSelectSpace,
  onScrollToSection,
}: HeaderProps) {
  const t = LABELS[language];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (activeSpace !== ActiveSpace.PATIENT) {
      onSelectSpace(ActiveSpace.PATIENT);
      window.setTimeout(() => onScrollToSection(sectionId), 80);
    } else {
      onScrollToSection(sectionId);
    }
  };

  const handleDoctorToggle = () => {
    setMobileMenuOpen(false);
    onSelectSpace(
      activeSpace === ActiveSpace.DOCTOR ? ActiveSpace.PATIENT : ActiveSpace.DOCTOR
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#040d24]/85 backdrop-blur-xl border-b border-sky-400/20 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-3 sm:gap-4">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onSelectSpace(ActiveSpace.PATIENT);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 sm:gap-3 text-start cursor-pointer group shrink-0"
        >
          <ToothLogoIcon className="w-8 h-8 sm:w-9 sm:h-9 text-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.85)] shrink-0 transition-transform group-hover:scale-105" />
          <div dir="ltr" className="text-left leading-tight">
            <span className="font-display text-lg sm:text-2xl font-bold tracking-tight text-white whitespace-nowrap block">
              Eline <span className="glow-text-cyan">Dental</span>
            </span>
            <span className="hidden sm:block text-xs text-sky-200/80 whitespace-nowrap mt-0.5">
              {CLINIC_INFO.doctorFrenchName} · Azeffoun
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav
          aria-label={t.navAria}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-sky-100/85"
        >
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.home}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('services')}
            className="hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.services}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('booking-card')}
            className="hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.booking}
          </button>
        </nav>

        {/* Right Controls: 3-Language Switcher + Doctor Space */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="flex items-center gap-0.5 sm:gap-1 p-1 rounded-full bg-slate-950/75 border border-sky-400/35"
            role="group"
            aria-label={t.langAria}
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLanguage(opt.code)}
                className={`px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  language === opt.code
                    ? 'bg-sky-500/30 text-white border border-sky-300/70 shadow-[0_0_12px_rgba(56,189,248,0.45)]'
                    : 'text-sky-200/75 hover:text-white border border-transparent'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleDoctorToggle}
            className={`hidden md:inline-flex px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeSpace === ActiveSpace.DOCTOR
                ? 'glow-btn-primary text-white'
                : 'border-sky-400/45 bg-sky-950/50 text-sky-100 hover:bg-sky-500/20 hover:border-sky-300'
            }`}
          >
            {activeSpace === ActiveSpace.DOCTOR ? t.patientSpace : t.doctorSpace}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-sky-400/35 text-sky-200 hover:bg-sky-500/15 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-t border-sky-400/20 bg-[#05112c]/95 px-5 py-4 space-y-2"
          >
            <button
              type="button"
              onClick={() => handleNavClick('hero')}
              className="block w-full text-start py-2.5 text-sm font-medium text-sky-100 border-b border-sky-400/15 cursor-pointer"
            >
              {t.home}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('services')}
              className="block w-full text-start py-2.5 text-sm font-medium text-sky-100 border-b border-sky-400/15 cursor-pointer"
            >
              {t.services}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('booking-card')}
              className="block w-full text-start py-2.5 text-sm font-medium text-sky-100 border-b border-sky-400/15 cursor-pointer"
            >
              {t.booking}
            </button>
            <button
              type="button"
              onClick={handleDoctorToggle}
              className="block w-full text-start py-2.5 text-sm font-semibold text-sky-300 cursor-pointer"
            >
              {activeSpace === ActiveSpace.DOCTOR ? t.patientSpace : t.doctorSpace}
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
