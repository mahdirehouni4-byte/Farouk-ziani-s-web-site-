import { FormEvent, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Loader2,
  Lock,
  Printer,
  Wallet,
} from 'lucide-react';
import {
  ALL_TIME_SLOTS,
  CLINIC_INFO,
  DENTAL_SERVICES,
  KABYLE_DAYS_SHORT,
  KABYLE_MONTHS_SHORT,
  formatDateArabic,
  formatDateKabyle,
  getServiceById,
  getUpcomingDates,
} from '../data/clinicData';
import {
  Appointment,
  AppointmentStatus,
  DentalService,
  Language,
  PaymentStatus,
  ServiceId,
} from '../types/clinic';
import {
  formatAlgerianPhone,
  formatCardNumberInput,
  formatDZD,
  formatExpiryInput,
  generateReceiptRef,
} from '../utils/storage';
import { EdahabiaCardPreview } from './EdahabiaCardPreview';
import { ToothLogoIcon, ToothOutlineIcon } from './DentalIcons';

interface InlineBookingCardProps {
  language: Language;
  selectedServiceId: ServiceId;
  onSelectServiceId: (id: ServiceId) => void;
  existingAppointments: Appointment[];
  onCompleteBooking: (appointment: Appointment) => void;
  onGoToDoctor: () => void;
}

type BookingStep = 1 | 2 | 3 | 4;
type PaymentMethodChoice = 'edahabia' | 'clinic';

const FR_DAYS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const FR_MONTHS = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.',
];

const AR_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const AR_MONTHS = [
  'جانفي',
  'فيفري',
  'مارس',
  'أفريل',
  'ماي',
  'جوان',
  'جويلية',
  'أوت',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const BOOKING_COPY = {
  [Language.AR]: {
    step1: 'العلاج',
    step2: 'الموعد',
    step3: 'الدفع',
    qService: 'أي علاج تحتاج؟',
    continue: 'متابعة',
    back: 'رجوع',
    qDate: 'اختر اليوم والساعة المتاحة',
    today: 'اليوم',
    slotsNote: 'الأوقات المشطوبة محجوزة مسبقاً. (يومياً ما عدا الجمعة: 09:00–12:30 ثم 13:30–17:00)',
    errSlot: 'يرجى اختيار الساعة المتاحة قبل المتابعة.',
    qPay: 'معلوماتك والدفع الإلكتروني',
    fullName: 'الاسم الكامل',
    namePlaceholder: 'مثال: محمد بن عمر',
    phone: 'رقم الهاتف',
    payEdahabia: 'البطاقة الذهبية (Edahabia)',
    payClinic: 'الدفع في العيادة (معلق)',
    demoHint: 'تجربة: أدخل أي أرقام عشوائية، لا يتم إرسال أي بيانات.',
    fillDemo: 'ملء بيانات تجريبية',
    cardNum: 'رقم البطاقة الذهبية',
    expiry: 'تاريخ الانتهاء',
    cvv: 'رمز الأمان (CVC)',
    clinicNote: 'سيتم تثبيت موعدك مباشرة في جدول الطبيب بحالة دفع «معلق»، ويمكنك الدفع نقداً أو بالبطاقة الذهبية عند وصولك للعيادة.',
    processing: 'جاري التأكيد...',
    payPrefix: 'دفع',
    confirmBooking: 'تأكيد الحجز',
    confirmedTitle: 'تم تأكيد موعدك بنجاح',
    confirmedPaid: 'تم تأكيد الدفع بالبطاقة الذهبية وإصدار إيصال الحجز.',
    confirmedPending: 'تم تسجيل الموعد. يرجى تسوية المبلغ في العيادة عند الحضور.',
    ref: 'المرجع',
    patient: 'المريض',
    service: 'العلاج',
    dateTime: 'التاريخ والوقت',
    payment: 'الدفع',
    paidEdahabiaStatus: 'مدفوع بالذهبية',
    pendingStatus: 'معلق — بالعيادة',
    amount: 'المبلغ',
    print: 'طباعة الإيصال',
    viewDoctor: 'معاينة في مساحة الطبيب',
    newBooking: 'حجز موعد آخر',
    errName: 'يرجى إدخال الاسم واللقب الكامل.',
    errPhone: 'يرجى إدخال رقم هاتف جزائري صحيح.',
    errCard: 'رقم البطاقة يجب أن يتكون من 16 رقماً.',
    errExpiry: 'صيغة التاريخ: MM/AA',
    errCvv: 'رمز CVC من 3 أرقام.',
  },
  [Language.FR]: {
    step1: 'Soin',
    step2: 'Créneau',
    step3: 'Paiement',
    qService: 'Quel soin ?',
    continue: 'Continuer',
    back: 'Retour',
    qDate: 'Quel jour et quelle heure ?',
    today: 'Auj.',
    slotsNote: 'Les heures barrées sont déjà prises. (Ouvert sauf le vendredi : 9h–12h30 et 13h30–17h)',
    errSlot: 'Veuillez choisir une heure disponible.',
    qPay: 'Vos informations et le paiement',
    fullName: 'Nom complet',
    namePlaceholder: 'Ex : Karim Benali',
    phone: 'Téléphone',
    payEdahabia: 'Carte Edahabia',
    payClinic: 'Payer au cabinet',
    demoHint: "Démo : saisissez des chiffres au hasard, rien n'est envoyé.",
    fillDemo: 'Remplir (démo)',
    cardNum: 'Numéro de carte',
    expiry: 'Expiration',
    cvv: 'Code (CVC)',
    clinicNote: 'Votre rendez-vous sera enregistré avec le statut « En attente » et vous pourrez régler sur place au cabinet.',
    processing: 'Traitement...',
    payPrefix: 'Payer',
    confirmBooking: 'Confirmer',
    confirmedTitle: 'Rendez-vous confirmé',
    confirmedPaid: 'Paiement simulé via Edahabia accepté. Voici votre reçu.',
    confirmedPending: 'Votre créneau est réservé. Paiement à régler au cabinet.',
    ref: 'Référence',
    patient: 'Patient',
    service: 'Soin',
    dateTime: 'Date & heure',
    payment: 'Paiement',
    paidEdahabiaStatus: 'Payé via Edahabia',
    pendingStatus: 'En attente (cabinet)',
    amount: 'Montant',
    print: 'Imprimer',
    viewDoctor: "Voir dans l'espace docteur",
    newBooking: 'Nouveau rendez-vous',
    errName: 'Veuillez saisir votre nom complet.',
    errPhone: 'Numéro de téléphone algérien invalide.',
    errCard: 'Le numéro de carte doit contenir 16 chiffres.',
    errExpiry: 'Format requis : MM/AA',
    errCvv: 'Code CVC à 3 chiffres.',
  },
  [Language.KAB]: {
    step1: 'Adawi',
    step2: 'Akud',
    step3: 'Axelleṣ',
    qService: 'Anwa adawi i tebɣiḍ ?',
    continue: 'Kemmel',
    back: 'Uɣal',
    qDate: 'Fren ass d ssaɛa i yellan',
    today: 'Ass-a',
    slotsNote: 'Isragen yuran s uzrig ttwajmeɛn yakan. (Yeldi yal ass ala Lǧemɛa : 09:00–12:30, 13:30–17:00)',
    errSlot: 'Ttxil-k fren ssaɛa i yellan.',
    qPay: 'Isallen-ik d uxelleṣ s Internet',
    fullName: 'Isem d uɣara',
    namePlaceholder: 'Amedya : Karim Benali',
    phone: 'Uṭṭun n tilifun',
    payEdahabia: 'Takaṛḍa Edahabia',
    payClinic: 'Axelleṣ di tnarit',
    demoHint: 'Armi : sekcem izwilen akka kan, ulac ayen yettwaznen.',
    fillDemo: 'Ččar (armi)',
    cardNum: 'Uṭṭun n tkaṛḍa',
    expiry: 'Azemz n taggara',
    cvv: 'Tangalt (CVC)',
    clinicNote: 'Ad yettwaḥrez ttiɛad-ik s waddad « Yegguni », tzemreḍ ad txellṣeḍ di tnarit mi ara d-taseḍ.',
    processing: 'Aselkem...',
    payPrefix: 'Xelleṣ',
    confirmBooking: 'Sentem ttiɛad',
    confirmedTitle: 'Ttiɛad-ik yettwasentem',
    confirmedPaid: 'Axelleṣ s Edahabia yettwaqbel. Atan uwekkid-ik.',
    confirmedPending: 'Ttiɛad yettwaḥrez. Axelleṣ di tnarit mi ara d-taseḍ.',
    ref: 'Tamsukimt',
    patient: 'Amuḍin',
    service: 'Adawi',
    dateTime: 'Azemz d ssaɛa',
    payment: 'Axelleṣ',
    paidEdahabiaStatus: 'Yettwaxelleṣ s Edahabia',
    pendingStatus: 'Yegguni (di tnarit)',
    amount: 'Ssuma',
    print: 'Siggez',
    viewDoctor: 'Wali di tallunt n umejjay',
    newBooking: 'Ttiɛad amaynut',
    errName: 'Ttxil-k sekcem isem-ik ummid.',
    errPhone: 'Uṭṭun n tilifun d arameɣtu.',
    errCard: 'Uṭṭun n tkaṛḍa yessefk ad yesɛu 16 n yizwilen.',
    errExpiry: 'Tamasalt : MM/AA',
    errCvv: 'Tangalt CVC s 3 n yizwilen.',
  },
};

function getServiceLabel(service: DentalService, lang: Language): string {
  if (lang === Language.AR) return service.name;
  if (lang === Language.KAB) return service.kabyleName;
  return service.frenchName;
}

function formatDateByLang(isoDate: string, lang: Language): string {
  if (lang === Language.AR) return formatDateArabic(isoDate);
  if (lang === Language.KAB) return formatDateKabyle(isoDate);
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dateObj = new Date(y, m - 1, d);
  return `${FR_DAYS[dateObj.getDay()]} ${d} ${FR_MONTHS[dateObj.getMonth()]}`;
}

function getShortDayInfo(isoDate: string, lang: Language) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  if (lang === Language.AR) {
    return {
      dayName: AR_DAYS[dateObj.getDay()],
      dayNum: String(d).padStart(2, '0'),
      monthShort: AR_MONTHS[dateObj.getMonth()],
    };
  }
  if (lang === Language.KAB) {
    return {
      dayName: KABYLE_DAYS_SHORT[dateObj.getDay()],
      dayNum: String(d).padStart(2, '0'),
      monthShort: KABYLE_MONTHS_SHORT[dateObj.getMonth()],
    };
  }
  return {
    dayName: FR_DAYS[dateObj.getDay()],
    dayNum: String(d).padStart(2, '0'),
    monthShort: FR_MONTHS[dateObj.getMonth()],
  };
}

function formatPriceByLang(amount: number, lang: Language): string {
  if (lang === Language.AR) return formatDZD(amount);
  return `${amount.toLocaleString('fr-FR')} DA`;
}

function formatDurationByLang(minutes: number, labelAr: string, lang: Language): string {
  if (lang === Language.AR) return labelAr;
  if (lang === Language.KAB) return minutes === 60 ? '1 n ssaɛa' : `${minutes} n dqiqa`;
  return minutes === 60 ? '1 h' : `${minutes} min`;
}

export function InlineBookingCard({
  language,
  selectedServiceId,
  onSelectServiceId,
  existingAppointments,
  onCompleteBooking,
  onGoToDoctor,
}: InlineBookingCardProps) {
  const isAr = language === Language.AR;
  const t = BOOKING_COPY[language];
  const upcomingDates = useMemo(() => getUpcomingDates(10), []);

  const [step, setStep] = useState<BookingStep>(1);
  const [selectedDate, setSelectedDate] = useState<string>(upcomingDates[0]?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodChoice>('edahabia');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [cvvFocused, setCvvFocused] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<Appointment | null>(null);

  const selectedService = getServiceById(selectedServiceId);

  const bookedSlotsForSelectedDate = useMemo(() => {
    return new Set(
      existingAppointments
        .filter(
          (apt) =>
            apt.date === selectedDate &&
            apt.appointmentStatus !== AppointmentStatus.CANCELLED
        )
        .map((apt) => apt.timeSlot)
    );
  }, [existingAppointments, selectedDate]);

  const handleSelectDate = (iso: string) => {
    setSelectedDate(iso);
    setSelectedSlot('');
    setErrors((prev) => ({ ...prev, slot: '' }));
  };

  const handleFillDemoEdahabia = () => {
    setCardNumber('6280 5412 8890 4321');
    setExpiry('08/29');
    setCvv('418');
    setCardholderName(patientName.trim() ? 'FAROUK ZIANI' : 'AMINE DJEBBAR');
    setErrors({});
  };

  const handleSubmitCheckout = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (patientName.trim().length < 3) {
      nextErrors.patientName = t.errName;
    }
    const phoneDigits = patientPhone.replace(/\D/g, '');
    if (phoneDigits.length < 9 || phoneDigits.length > 10) {
      nextErrors.patientPhone = t.errPhone;
    }

    if (paymentMethod === 'edahabia') {
      if (cardNumber.replace(/\D/g, '').length !== 16) {
        nextErrors.cardNumber = t.errCard;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
        nextErrors.expiry = t.errExpiry;
      }
      if (cvv.replace(/\D/g, '').length !== 3) {
        nextErrors.cvv = t.errCvv;
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsProcessing(true);

    window.setTimeout(() => {
      const cardDigits = cardNumber.replace(/\D/g, '');
      const appointment: Appointment = {
        id: `apt-${Date.now()}`,
        receiptRef: generateReceiptRef(),
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        priceDZD: selectedService.priceDZD,
        date: selectedDate,
        timeSlot: selectedSlot,
        patientName: patientName.trim(),
        patientPhone: patientPhone.trim(),
        notes: notes.trim() || undefined,
        paymentStatus:
          paymentMethod === 'edahabia'
            ? PaymentStatus.PAID_EDAHABIA
            : PaymentStatus.PENDING,
        paymentCardLast4:
          paymentMethod === 'edahabia' ? cardDigits.slice(-4) : undefined,
        cardholderName:
          paymentMethod === 'edahabia'
            ? (cardholderName.trim() || patientName.trim()).toUpperCase()
            : undefined,
        appointmentStatus: AppointmentStatus.PENDING,
        createdAt: new Date().toISOString(),
      };

      onCompleteBooking(appointment);
      setConfirmedAppointment(appointment);
      setIsProcessing(false);
      setStep(4);
    }, 950);
  };

  const resetForNewBooking = () => {
    setStep(1);
    setSelectedSlot('');
    setPatientName('');
    setPatientPhone('');
    setNotes('');
    setCardNumber('');
    setExpiry('');
    setCvv('');
    setCardholderName('');
    setErrors({});
    setConfirmedAppointment(null);
  };

  const stepMeta = [
    { num: 1, label: t.step1 },
    { num: 2, label: t.step2 },
    { num: 3, label: t.step3 },
  ];

  const ForwardIcon = isAr ? ChevronLeft : ChevronRight;
  const BackIcon = isAr ? ChevronRight : ChevronLeft;

  return (
    <div
      id="booking-card"
      className="glass-panel rounded-3xl p-5 sm:p-8 lg:p-10 w-full max-w-3xl mx-auto scroll-mt-24 print-receipt"
    >
      {/* 1 — 2 — 3 Stepper */}
      {step < 4 && (
        <div className="mb-8 no-print">
          <div className="relative flex items-center justify-between max-w-md mx-auto">
            <div className="absolute top-[18px] inset-x-[16%] h-[2px] bg-sky-900/90" />
            <div
              className={`absolute top-[18px] h-[2px] bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.85)] transition-all duration-300 ${
                isAr ? 'right-[16%]' : 'left-[16%]'
              }`}
              style={{
                width: step === 1 ? '0%' : step === 2 ? '34%' : '68%',
              }}
            />

            {stepMeta.map((item) => {
              const isActive = step === item.num;
              const isDone = step > item.num;
              return (
                <button
                  key={item.num}
                  type="button"
                  disabled={!isDone || isProcessing}
                  onClick={() => {
                    if (isDone) setStep(item.num as BookingStep);
                  }}
                  className={`relative z-10 flex flex-col items-center gap-2 ${
                    isDone ? 'cursor-pointer' : 'cursor-default'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-sm font-bold tabular-nums transition-all ${
                      isActive
                        ? 'bg-gradient-to-b from-sky-300 to-sky-600 text-white border border-sky-100 shadow-[0_0_20px_rgba(56,189,248,0.9)]'
                        : isDone
                        ? 'bg-sky-900/90 text-sky-200 border border-sky-400/80 shadow-[0_0_12px_rgba(56,189,248,0.45)]'
                        : 'bg-slate-900/90 text-slate-300 border border-sky-500/35'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span
                    className={`text-xs font-medium whitespace-nowrap ${
                      isActive ? 'text-sky-200' : isDone ? 'text-sky-300/90' : 'text-slate-400'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* STEP 1 */}
        {step === 1 && (
          <motion.div
            key="inline-step-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <ToothLogoIcon className="w-8 h-8 text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.85)] shrink-0" />
              <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white">
                {t.qService}
              </h3>
            </div>

            <div className="space-y-3">
              {DENTAL_SERVICES.map((service) => {
                const isSelected = service.id === selectedServiceId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onSelectServiceId(service.id)}
                    className={`w-full text-start px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected ? 'glow-row-active' : 'glow-row-idle'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <ToothOutlineIcon
                        className={`w-7 h-7 shrink-0 ${
                          isSelected
                            ? 'text-sky-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.85)]'
                            : 'text-sky-400/80'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-base text-white truncate">
                          {getServiceLabel(service, language)}
                        </p>
                        <p className="text-xs sm:text-sm text-sky-200/75 tabular-nums mt-0.5">
                          {formatDurationByLang(service.durationMinutes, service.durationLabel, language)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 shrink-0">
                      <span className="font-mono text-base sm:text-lg font-bold text-white tabular-nums whitespace-nowrap">
                        {formatPriceByLang(service.priceDZD, language)}
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected
                            ? 'border-sky-300 bg-sky-500/30 shadow-[0_0_10px_rgba(56,189,248,0.8)]'
                            : 'border-sky-400/45 bg-transparent'
                        }`}
                      >
                        {isSelected && (
                          <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="glow-btn-primary w-full sm:w-auto sm:min-w-[260px] py-3.5 px-8 rounded-full text-base font-bold text-white inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{t.continue}</span>
                <ForwardIcon className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <motion.div
            key="inline-step-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
              {t.qDate}
            </h3>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 mb-6">
              {upcomingDates.map((d) => {
                const info = getShortDayInfo(d.iso, language);
                const isSelected = d.iso === selectedDate;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => handleSelectDate(d.iso)}
                    className={`py-3 px-2 rounded-2xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-sky-500/25 border-sky-300 shadow-[0_0_18px_rgba(56,189,248,0.45)] text-white'
                        : 'bg-slate-900/60 border-sky-500/25 text-slate-200 hover:border-sky-400/60'
                    }`}
                  >
                    <span className="block text-[11px] text-sky-200/80">
                      {d.isToday ? t.today : info.dayName}
                    </span>
                    <span className="block font-mono text-xl font-bold tabular-nums mt-0.5">
                      {info.dayNum}
                    </span>
                    <span className="block text-[11px] text-sky-200/70">
                      {info.monthShort}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
              {ALL_TIME_SLOTS.map((slot) => {
                const isTaken = bookedSlotsForSelectedDate.has(slot);
                const isSelected = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isTaken}
                    onClick={() => {
                      setSelectedSlot(slot);
                      setErrors((prev) => ({ ...prev, slot: '' }));
                    }}
                    className={`py-2.5 px-3 rounded-xl border font-mono text-sm font-semibold tabular-nums transition-all ${
                      isTaken
                        ? 'bg-slate-950/60 border-slate-800 text-slate-500 line-through cursor-not-allowed'
                        : isSelected
                        ? 'bg-sky-400 border-sky-200 text-slate-950 shadow-[0_0_18px_rgba(56,189,248,0.7)] cursor-pointer'
                        : 'bg-slate-900/70 border-sky-500/28 text-sky-50 hover:border-sky-400/80 cursor-pointer'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-xs text-sky-200/70">{t.slotsNote}</p>

            {errors.slot && (
              <p className="mt-3 text-sm text-rose-300" role="alert">
                {errors.slot}
              </p>
            )}

            <div className="mt-7 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-3 rounded-full border border-sky-400/45 text-sm font-medium text-sky-100 hover:bg-sky-500/15 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <BackIcon className="w-4 h-4" />
                <span>{t.back}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!selectedSlot) {
                    setErrors({ slot: t.errSlot });
                    return;
                  }
                  setErrors({});
                  setStep(3);
                }}
                className="glow-btn-primary px-8 py-3 rounded-full text-sm sm:text-base font-bold text-white inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>{t.continue}</span>
                <ForwardIcon className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <motion.form
            key="inline-step-3"
            onSubmit={handleSubmitCheckout}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-4">
              {t.qPay}
            </h3>

            <div className="mb-6 p-4 rounded-2xl bg-sky-950/75 border border-sky-400/35 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-white text-base">
                  {getServiceLabel(selectedService, language)}
                </p>
                <p className="text-xs sm:text-sm text-sky-200/80 mt-0.5 tabular-nums">
                  {formatDateByLang(selectedDate, language)} ·{' '}
                  <span className="font-mono text-white">{selectedSlot}</span>
                </p>
              </div>
              <span className="font-mono text-xl font-bold text-sky-300 tabular-nums">
                {formatPriceByLang(selectedService.priceDZD, language)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label
                  htmlFor="inline-name"
                  className="block text-sm font-medium text-sky-100 mb-1.5"
                >
                  {t.fullName}
                </label>
                <input
                  id="inline-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setErrors((prev) => ({ ...prev, patientName: '' }));
                  }}
                  placeholder={t.namePlaceholder}
                  className="glow-input w-full px-4 py-3 rounded-xl text-sm"
                />
                {errors.patientName && (
                  <p className="mt-1 text-xs text-rose-300">{errors.patientName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inline-phone"
                  className="block text-sm font-medium text-sky-100 mb-1.5"
                >
                  {t.phone}
                </label>
                <input
                  id="inline-phone"
                  type="tel"
                  dir="ltr"
                  value={patientPhone}
                  onChange={(e) => {
                    setPatientPhone(formatAlgerianPhone(e.target.value));
                    setErrors((prev) => ({ ...prev, patientPhone: '' }));
                  }}
                  placeholder="0555 12 34 56"
                  className="glow-input w-full px-4 py-3 rounded-xl text-sm font-mono tabular-nums text-left"
                />
                {errors.patientPhone && (
                  <p className="mt-1 text-xs text-rose-300">{errors.patientPhone}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-1.5 bg-slate-950/70 border border-sky-500/25 rounded-2xl mb-6">
              <button
                type="button"
                onClick={() => {
                  setPaymentMethod('edahabia');
                  setErrors({});
                }}
                className={`py-2.5 px-4 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  paymentMethod === 'edahabia'
                    ? 'bg-sky-500/25 text-white border border-sky-400/60 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                    : 'text-slate-300 hover:text-white border border-transparent'
                }`}
              >
                <CreditCard className="w-4 h-4 text-amber-300" />
                <span>{t.payEdahabia}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPaymentMethod('clinic');
                  setErrors({});
                }}
                className={`py-2.5 px-4 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  paymentMethod === 'clinic'
                    ? 'bg-sky-500/25 text-white border border-sky-400/60 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                    : 'text-slate-300 hover:text-white border border-transparent'
                }`}
              >
                <Wallet className="w-4 h-4 text-sky-300" />
                <span>{t.payClinic}</span>
              </button>
            </div>

            {paymentMethod === 'edahabia' ? (
              <div className="space-y-5">
                <EdahabiaCardPreview
                  cardNumber={cardNumber}
                  cardholderName={cardholderName || patientName}
                  expiry={expiry}
                  cvv={cvv}
                  isFlipped={cvvFocused}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sky-200/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-sky-400" />
                    {t.demoHint}
                  </span>
                  <button
                    type="button"
                    onClick={handleFillDemoEdahabia}
                    className="text-sky-300 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    {t.fillDemo}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="inline-card"
                      className="block text-sm font-medium text-sky-100 mb-1.5"
                    >
                      {t.cardNum}
                    </label>
                    <input
                      id="inline-card"
                      type="text"
                      inputMode="numeric"
                      dir="ltr"
                      value={cardNumber}
                      onChange={(e) => {
                        setCardNumber(formatCardNumberInput(e.target.value));
                        setErrors((prev) => ({ ...prev, cardNumber: '' }));
                      }}
                      placeholder="0000 0000 0000 0000"
                      className="glow-input w-full px-4 py-3 rounded-xl text-sm font-mono tabular-nums text-left tracking-wider"
                    />
                    {errors.cardNumber && (
                      <p className="mt-1 text-xs text-rose-300">{errors.cardNumber}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inline-expiry"
                      className="block text-sm font-medium text-sky-100 mb-1.5"
                    >
                      {t.expiry}
                    </label>
                    <input
                      id="inline-expiry"
                      type="text"
                      inputMode="numeric"
                      dir="ltr"
                      value={expiry}
                      onChange={(e) => {
                        setExpiry(formatExpiryInput(e.target.value));
                        setErrors((prev) => ({ ...prev, expiry: '' }));
                      }}
                      placeholder="MM/AA"
                      className="glow-input w-full px-4 py-3 rounded-xl text-sm font-mono tabular-nums text-left"
                    />
                    {errors.expiry && (
                      <p className="mt-1 text-xs text-rose-300">{errors.expiry}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inline-cvv"
                      className="block text-sm font-medium text-sky-100 mb-1.5"
                    >
                      {t.cvv}
                    </label>
                    <input
                      id="inline-cvv"
                      type="text"
                      inputMode="numeric"
                      maxLength={3}
                      dir="ltr"
                      value={cvv}
                      onFocus={() => setCvvFocused(true)}
                      onBlur={() => setCvvFocused(false)}
                      onChange={(e) => {
                        setCvv(e.target.value.replace(/\D/g, '').slice(0, 3));
                        setErrors((prev) => ({ ...prev, cvv: '' }));
                      }}
                      placeholder="123"
                      className="glow-input w-full px-4 py-3 rounded-xl text-sm font-mono tabular-nums text-left"
                    />
                    {errors.cvv && (
                      <p className="mt-1 text-xs text-rose-300">{errors.cvv}</p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-sky-500/25 text-sm text-sky-100/90 leading-relaxed">
                {t.clinicNote}
              </div>
            )}

            <div className="mt-7 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => setStep(2)}
                className="px-5 py-3 rounded-full border border-sky-400/45 text-sm font-medium text-sky-100 hover:bg-sky-500/15 inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40"
              >
                <BackIcon className="w-4 h-4" />
                <span>{t.back}</span>
              </button>

              <button
                type="submit"
                disabled={isProcessing}
                className="glow-btn-primary px-7 sm:px-9 py-3.5 rounded-full text-sm sm:text-base font-bold text-white inline-flex items-center justify-center gap-2 transition-all cursor-pointer min-w-[190px] disabled:opacity-75"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.processing}</span>
                  </>
                ) : paymentMethod === 'edahabia' ? (
                  <span>
                    {`${t.payPrefix} ${formatPriceByLang(selectedService.priceDZD, language)}`}
                  </span>
                ) : (
                  <span>{t.confirmBooking}</span>
                )}
              </button>
            </div>
          </motion.form>
        )}

        {/* STEP 4: RECEIPT */}
        {step === 4 && confirmedAppointment && (
          <motion.div
            key="inline-step-4"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
          >
            <div className="text-center pb-6 border-b border-sky-400/25">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3 drop-shadow-[0_0_14px_rgba(52,211,153,0.65)]" />
              <h3 className="font-display text-2xl font-bold text-white">
                {t.confirmedTitle}
              </h3>
              <p className="mt-1.5 text-sm text-sky-200/80">
                {confirmedAppointment.paymentStatus === PaymentStatus.PAID_EDAHABIA
                  ? t.confirmedPaid
                  : t.confirmedPending}
              </p>
            </div>

            <dl className="py-5 divide-y divide-sky-400/15 text-sm">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-sky-200/75">{t.ref}</dt>
                <dd className="font-mono font-semibold text-white tabular-nums" dir="ltr">
                  {confirmedAppointment.receiptRef}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-sky-200/75">{t.patient}</dt>
                <dd className="font-medium text-white">{confirmedAppointment.patientName}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-sky-200/75">{t.service}</dt>
                <dd className="font-medium text-white">
                  {getServiceLabel(getServiceById(confirmedAppointment.serviceId), language)}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-sky-200/75">{t.dateTime}</dt>
                <dd className="font-medium text-white tabular-nums">
                  {formatDateByLang(confirmedAppointment.date, language)} ·{' '}
                  <span className="font-mono">{confirmedAppointment.timeSlot}</span>
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-sky-200/75">{t.payment}</dt>
                <dd className="font-semibold">
                  {confirmedAppointment.paymentStatus === PaymentStatus.PAID_EDAHABIA ? (
                    <span className="text-emerald-300">
                      {t.paidEdahabiaStatus}{' '}
                      <span className="font-mono" dir="ltr">
                        (•••• {confirmedAppointment.paymentCardLast4})
                      </span>
                    </span>
                  ) : (
                    <span className="text-amber-300">{t.pendingStatus}</span>
                  )}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-base font-semibold text-white">{t.amount}</dt>
                <dd className="font-mono text-xl font-bold text-sky-300 tabular-nums">
                  {formatPriceByLang(confirmedAppointment.priceDZD, language)}
                </dd>
              </div>
            </dl>

            <p className="text-xs text-sky-200/70 pb-5 border-b border-sky-400/20">
              {CLINIC_INFO.street} · {CLINIC_INFO.phone}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 no-print">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-full border border-sky-400/45 text-sm font-medium text-sky-100 hover:bg-sky-500/15 inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t.print}</span>
                </button>
                <button
                  type="button"
                  onClick={onGoToDoctor}
                  className="text-sm font-medium text-sky-300 hover:text-white underline underline-offset-4 cursor-pointer px-2"
                >
                  {t.viewDoctor}
                </button>
              </div>

              <button
                type="button"
                onClick={resetForNewBooking}
                className="glow-btn-primary px-6 py-2.5 rounded-full text-sm font-bold text-white cursor-pointer"
              >
                {t.newBooking}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
