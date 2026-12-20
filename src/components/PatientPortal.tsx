import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Appointment, Language, ServiceId } from '../types/clinic';
import { GlowingToothHero } from './GlowingToothHero';
import {
  ToothCleaningIcon,
  ToothConsultIcon,
  ToothLogoIcon,
  ToothShieldIcon,
  ToothWhiteningIcon,
} from './DentalIcons';
import { InlineBookingCard } from './InlineBookingCard';

interface PatientPortalProps {
  language: Language;
  appointments: Appointment[];
  onCompleteBooking: (appointment: Appointment) => void;
  onGoToDoctor: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const COPY = {
  [Language.AR]: {
    heroLine1: 'ابتسامتك،',
    heroLine2: 'أولويتنا',
    heroSub: 'رعاية أسنان عالية الجودة بأحدث التقنيات الطبية وحجز فوري عبر الإنترنت في أزفون، تيزي وزو.',
    ctaBook: 'احجز موعداً الآن',
    whatsapp: 'واتساب العيادة',
    servicesHeading: 'خدماتنا',
    hoursTitle: 'مفتوح يومياً ما عدا الجمعة',
    hoursBody: 'من 09:00 إلى 12:30، ثم من 13:30 إلى 17:00',
    cabinetLabel: 'عيادة د. فاروق زياني',
    doctorLink: 'دخول مساحة الطبيب ←',
    motto: 'ابتسامة صحية، حياة أفضل',
    demoNotice: CLINIC_INFO.demoNotice,
    scrollTop: 'العودة إلى الأعلى',
  },
  [Language.FR]: {
    heroLine1: 'Votre sourire,',
    heroLine2: 'notre priorité',
    heroSub: 'Des soins dentaires de qualité avec une technologie de pointe à Azeffoun, Tizi Ouzou.',
    ctaBook: 'Réserver un rendez-vous',
    whatsapp: 'WhatsApp',
    servicesHeading: 'Nos Services',
    hoursTitle: 'Ouvert tous les jours (sauf vendredi)',
    hoursBody: 'de 9h à 12h30, puis de 13h30 à 17h.',
    cabinetLabel: 'Cabinet du Dr Farouk Ziani',
    doctorLink: 'Accéder à l’espace docteur →',
    motto: 'Un sourire en bonne santé, une vie meilleure',
    demoNotice: 'Maquette de démonstration : prix indicatifs, aucun paiement réel.',
    scrollTop: 'Remonter en haut',
  },
  [Language.KAB]: {
    heroLine1: 'Acmumeḥ-ik,',
    heroLine2: 'd tazwart-nneɣ',
    heroSub: 'Aḥader yelhan n tuɣmas s tteknulujit tamaynut di Aẓeffun, Tizi Uzzu.',
    ctaBook: 'Ṭṭef ttiɛad tura',
    whatsapp: 'WhatsApp',
    servicesHeading: 'Imeẓla-nneɣ',
    hoursTitle: 'Yeldi yal ass (ala Lǧemɛa)',
    hoursBody: 'seg 09:00 ar 12:30, umbeɛd seg 13:30 ar 17:00.',
    cabinetLabel: 'Tanarit n Dr Farouk Ziani',
    doctorLink: 'Kcem ar tallunt n umejjay →',
    motto: 'Acmumeḥ yeṣḥan, tudert ifazen',
    demoNotice: 'Asali n umedya : ssumat d tiseknanin, ulac axelleṣ n tidet.',
    scrollTop: 'Uɣal s ufella',
  },
};

export function PatientPortal({
  language,
  appointments,
  onCompleteBooking,
  onGoToDoctor,
  onScrollToSection,
}: PatientPortalProps) {
  const isAr = language === Language.AR;
  const t = COPY[language];
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>(
    ServiceId.CONSULTATION
  );

  const serviceTiles = [
    {
      id: ServiceId.CONSULTATION,
      label: {
        [Language.AR]: 'استشارة وفحص شامل',
        [Language.FR]: 'Consultation et examen',
        [Language.KAB]: 'Asenqed d usekyed',
      },
      Icon: ToothConsultIcon,
    },
    {
      id: ServiceId.CARIES,
      label: {
        [Language.AR]: 'علاج التسوس',
        [Language.FR]: 'Soins de carie',
        [Language.KAB]: 'Adawi n turṣit',
      },
      Icon: ToothShieldIcon,
    },
    {
      id: ServiceId.CLEANING,
      label: {
        [Language.AR]: 'إزالة الجير',
        [Language.FR]: 'Détartrage',
        [Language.KAB]: 'Asizdeg n tuɣmas',
      },
      Icon: ToothCleaningIcon,
    },
    {
      id: ServiceId.WHITENING,
      label: {
        [Language.AR]: 'تبييض الأسنان',
        [Language.FR]: 'Blanchiment',
        [Language.KAB]: 'Asimlel n tuɣmas',
      },
      Icon: ToothWhiteningIcon,
    },
  ];

  const handleTileClick = (id: ServiceId) => {
    setSelectedServiceId(id);
    onScrollToSection('booking-card');
  };

  const ForwardIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <div className="clinic-bg text-white overflow-x-clip">
      {/* HERO SECTION */}
      <section id="hero" className="relative pt-8 sm:pt-12 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Text Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="lg:col-span-6 z-10 text-center lg:text-start"
            >
              <h1 className="font-display font-bold tracking-tight leading-[1.18] text-[clamp(2.3rem,5vw,4rem)] text-white [text-wrap:balance]">
                {t.heroLine1}
                <br />
                <span className="glow-text-cyan">{t.heroLine2}</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-sky-100/80 max-w-md mx-auto lg:mx-0 leading-relaxed">
                {t.heroSub}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  type="button"
                  onClick={() => onScrollToSection('booking-card')}
                  className="glow-btn-primary px-7 py-3.5 rounded-full text-base font-bold text-white inline-flex items-center gap-2.5 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-5 h-5" />
                  <span>{t.ctaBook}</span>
                  <ForwardIcon className="w-4 h-4" />
                </button>

                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-full border border-sky-400/40 bg-slate-950/45 text-sm font-medium text-sky-100 hover:bg-sky-500/15 inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>{t.whatsapp}</span>
                </a>
              </div>
            </motion.div>

            {/* Glowing Futuristic 3D Tooth Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-6 relative"
            >
              <GlowingToothHero />
            </motion.div>
          </div>
        </div>

        {/* Signature Curved Glowing Wave Divider */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-16 sm:h-24"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroWaveLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.2" />
              </linearGradient>
              <filter id="waveGlow">
                <feGaussianBlur stdDeviation="4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M0,44 C360,118 1080,118 1440,36 L1440,120 L0,120 Z"
              fill="#030a1c"
              fillOpacity="0.72"
            />
            <path
              d="M0,44 C360,118 1080,118 1440,36"
              fill="none"
              stroke="url(#heroWaveLine)"
              strokeWidth="2.8"
              filter="url(#waveGlow)"
            />
          </svg>
        </div>
      </section>

      {/* Services Quick Tiles */}
      <section id="services" className="relative pt-6 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="text-center mb-8 sm:mb-10"
          >
            <ToothLogoIcon className="w-7 h-7 text-sky-400 mx-auto mb-2 drop-shadow-[0_0_10px_rgba(56,189,248,0.85)]" />
            <div className="flex items-center justify-center gap-5">
              <span className="h-[1px] w-14 sm:w-28 bg-gradient-to-l from-sky-400/80 to-transparent" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white whitespace-nowrap">
                {t.servicesHeading}
              </h2>
              <span className="h-[1px] w-14 sm:w-28 bg-gradient-to-r from-sky-400/80 to-transparent" />
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            {serviceTiles.map((tile, idx) => {
              const Icon = tile.Icon;
              const isSelected = selectedServiceId === tile.id;
              return (
                <motion.button
                  key={tile.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
                  onClick={() => handleTileClick(tile.id)}
                  className={`rounded-2xl p-5 sm:p-6 flex flex-col items-center justify-center text-center gap-3.5 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'glass-service-tile-active'
                      : 'glass-service-tile'
                  }`}
                >
                  <Icon className="w-11 h-11 text-sky-300 drop-shadow-[0_0_14px_rgba(56,189,248,0.75)]" />
                  <span className="text-sm sm:text-[15px] font-semibold text-white leading-snug">
                    {tile.label[language]}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inline 3-Step Glowing Booking Card */}
      <section className="relative pt-2 pb-16 sm:pb-24 px-4 sm:px-8">
        <InlineBookingCard
          language={language}
          selectedServiceId={selectedServiceId}
          onSelectServiceId={setSelectedServiceId}
          existingAppointments={appointments}
          onCompleteBooking={onCompleteBooking}
          onGoToDoctor={onGoToDoctor}
        />
      </section>

      {/* Bottom Clinic Info Footer */}
      <footer className="relative border-t border-sky-400/30 bg-[#020817]/95 pt-10 pb-8 no-print">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-6 items-start md:divide-x md:divide-x-reverse md:divide-sky-400/20">
            {/* Opening Hours */}
            <div className="flex items-start gap-3.5 md:px-4">
              <Clock className="w-6 h-6 text-sky-400 shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]" />
              <div className="text-sm text-sky-100/90 leading-relaxed">
                <p className="font-medium text-white">{t.hoursTitle}</p>
                <p className="text-sky-200/80 tabular-nums">{t.hoursBody}</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3.5 md:px-6">
              <MapPin className="w-6 h-6 text-sky-400 shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]" />
              <div className="text-sm text-sky-100/90 leading-relaxed">
                <p className="font-medium text-white" dir="ltr">
                  237 LSP Tifrest, Azeffoun, Tizi Ouzou.
                </p>
                <p className="text-xs text-sky-200/70 mt-0.5">{t.cabinetLabel}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3.5 md:px-6">
              <Phone className="w-6 h-6 text-sky-400 shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]" />
              <div className="text-sm">
                <a
                  href={CLINIC_INFO.phoneHref}
                  dir="ltr"
                  className="font-mono text-base font-bold text-sky-300 hover:text-white underline underline-offset-4 tabular-nums block"
                >
                  {CLINIC_INFO.phone}
                </a>
                <button
                  type="button"
                  onClick={onGoToDoctor}
                  className="text-xs text-sky-200/75 hover:text-sky-300 mt-1 cursor-pointer"
                >
                  {t.doctorLink}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Heartbeat Tagline Bar + Scroll Top Button */}
          <div className="mt-9 pt-6 border-t border-sky-400/15 flex items-center justify-between gap-4">
            <svg
              viewBox="0 0 120 32"
              className="w-20 sm:w-28 h-8 text-sky-400 shrink-0 hidden sm:block drop-shadow-[0_0_8px_rgba(56,189,248,0.85)]"
              aria-hidden="true"
            >
              <path
                d="M0 18 H34 L42 10 L49 26 L58 3 L67 24 L74 14 L82 18 H120"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="text-center flex-1">
              <p className="text-sm italic text-sky-100/90">{t.motto}</p>
              <p className="text-[11px] text-sky-200/55 mt-1">{t.demoNotice}</p>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label={t.scrollTop}
              className="w-10 h-10 rounded-full border border-sky-400/45 bg-slate-900/70 text-sky-200 hover:bg-sky-500/20 hover:text-white inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ChevronUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
