import { FormEvent, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCheck,
  Lock,
  LogOut,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CLINIC_INFO,
  DEMO_DOCTOR_CREDENTIALS,
  formatDateArabic,
  formatDateKabyle,
  getServiceById,
  getTodayISO,
} from '../data/clinicData';
import {
  Appointment,
  AppointmentStatus,
  Language,
  PaymentStatus,
} from '../types/clinic';
import { formatDZD } from '../utils/storage';

interface DoctorDashboardProps {
  language: Language;
  isAuthenticated: boolean;
  appointments: Appointment[];
  onLogin: () => void;
  onLogout: () => void;
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
  onResetDemoData: () => void;
}

type FilterTab = 'all' | AppointmentStatus;

const STATUS_LABELS: Record<Language, Record<AppointmentStatus, string>> = {
  [Language.AR]: {
    [AppointmentStatus.PENDING]: 'قيد الانتظار',
    [AppointmentStatus.CONFIRMED]: 'مؤكد',
    [AppointmentStatus.COMPLETED]: 'مكتمل',
    [AppointmentStatus.CANCELLED]: 'ملغى',
  },
  [Language.FR]: {
    [AppointmentStatus.PENDING]: 'En attente',
    [AppointmentStatus.CONFIRMED]: 'Confirmé',
    [AppointmentStatus.COMPLETED]: 'Terminé',
    [AppointmentStatus.CANCELLED]: 'Annulé',
  },
  [Language.KAB]: {
    [AppointmentStatus.PENDING]: 'Yegguni',
    [AppointmentStatus.CONFIRMED]: 'Yettwasentem',
    [AppointmentStatus.COMPLETED]: 'Yemmed',
    [AppointmentStatus.CANCELLED]: 'Yettwassefsex',
  },
};

const DASHBOARD_COPY = {
  [Language.AR]: {
    space: 'مساحة الطبيب',
    loginTitle: 'تسجيل دخول الطبيب',
    greeting: `مرحباً، ${CLINIC_INFO.doctorName}`,
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    loginBtn: 'دخول إلى لوحة التحكم',
    loginErr: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    demoTitle: 'بيانات الدخول التجريبية:',
    fillDemo: 'ملء تلقائي',
    reset: 'إعادة التعيين',
    resetNotice: 'تمت إعادة تعيين البيانات التجريبية بنجاح.',
    logout: 'خروج',
    all: 'الكل',
    kpiToday: 'مواعيد اليوم',
    kpiActivePrefix: 'من أصل',
    kpiActiveSuffix: 'موعد نشط',
    kpiRev: 'الإيرادات المحصلة',
    kpiRevSub: 'عبر البطاقة الذهبية',
    kpiPaid: 'مدفوع بالذهبية',
    kpiVsPending: 'مقابل',
    kpiPendingWord: 'معلق',
    kpiPending: 'دفع معلق (بالعيادة)',
    kpiUnpaidSuffix: 'مواعيد غير مدفوعة',
    searchPlaceholder: 'ابحث باسم المريض أو الهاتف...',
    emptyTitle: 'لا توجد مواعيد مطابقة للبحث',
    showAll: 'عرض الكل',
    thPatient: 'المريض',
    thService: 'العلاج',
    thDate: 'التاريخ والوقت',
    thAmount: 'المبلغ',
    thPayment: 'حالة الدفع',
    thStatus: 'الحالة',
    thActions: 'إجراءات',
    today: 'اليوم',
    paidBadge: 'مدفوع بالذهبية',
    pendingBadge: 'معلق (بالعيادة)',
    actConfirm: 'تأكيد',
    actComplete: 'إتمام',
    actCancel: 'إلغاء',
    closed: 'مغلق',
  },
  [Language.FR]: {
    space: 'Espace Docteur',
    loginTitle: 'Espace Docteur',
    greeting: `Bonjour, ${CLINIC_INFO.doctorFrenchName}`,
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    loginBtn: 'Se connecter',
    loginErr: 'E-mail ou mot de passe incorrect.',
    demoTitle: 'Accès démo :',
    fillDemo: 'Remplir',
    reset: 'Réinitialiser',
    resetNotice: 'Données de démonstration réinitialisées.',
    logout: 'Déconnexion',
    all: 'Tous',
    kpiToday: "Rendez-vous aujourd'hui",
    kpiActivePrefix: 'Sur',
    kpiActiveSuffix: 'rendez-vous actifs',
    kpiRev: 'Revenus encaissés',
    kpiRevSub: 'Paiements confirmés Edahabia',
    kpiPaid: 'Payé via Edahabia',
    kpiVsPending: 'Contre',
    kpiPendingWord: 'en attente',
    kpiPending: 'En attente (cabinet)',
    kpiUnpaidSuffix: 'créneaux à régler',
    searchPlaceholder: 'Rechercher un patient, tél...',
    emptyTitle: 'Aucun rendez-vous trouvé',
    showAll: 'Afficher tous',
    thPatient: 'Patient',
    thService: 'Soin',
    thDate: 'Date & heure',
    thAmount: 'Montant',
    thPayment: 'Paiement',
    thStatus: 'Statut',
    thActions: 'Actions',
    today: "Aujourd'hui",
    paidBadge: 'Payé via Edahabia',
    pendingBadge: 'En attente',
    actConfirm: 'Confirmer',
    actComplete: 'Terminer',
    actCancel: 'Annuler',
    closed: 'Clos',
  },
  [Language.KAB]: {
    space: 'Tallunt n umejjay',
    loginTitle: 'Tallunt n umejjay',
    greeting: `Azul, ${CLINIC_INFO.doctorFrenchName}`,
    email: 'Imayl',
    password: 'Awal uffir',
    loginBtn: 'Kcem',
    loginErr: 'Imayl neɣ awal uffir d arameɣtu.',
    demoTitle: 'Inekcumen n umedya :',
    fillDemo: 'Ččar',
    reset: 'Ales asenqed',
    resetNotice: 'Isallen n umedya uɣalen ar tazwara.',
    logout: 'Ffeɣ',
    all: 'Akk',
    kpiToday: 'Ttiɛadat n wass-a',
    kpiActivePrefix: 'Seg',
    kpiActiveSuffix: 'ttiɛadat urmiden',
    kpiRev: 'Idrimen yettwaḥeṣlen',
    kpiRevSub: 'S tkaṛḍa Edahabia',
    kpiPaid: 'Yettwaxelleṣ s Edahabia',
    kpiVsPending: 'Mgal',
    kpiPendingWord: 'yegguni',
    kpiPending: 'Yegguni (di tnarit)',
    kpiUnpaidSuffix: 'ttiɛadat ur nettwaxelleṣ',
    searchPlaceholder: 'Nadi amuḍin, tilifun...',
    emptyTitle: 'Ulac ttiɛad i d-yufan',
    showAll: 'Sken akk',
    thPatient: 'Amuḍin',
    thService: 'Adawi',
    thDate: 'Azemz d ssaɛa',
    thAmount: 'Ssuma',
    thPayment: 'Axelleṣ',
    thStatus: 'Addad',
    thActions: 'Tigawin',
    today: 'Ass-a',
    paidBadge: 'Yettwaxelleṣ s Edahabia',
    pendingBadge: 'Yegguni',
    actConfirm: 'Sentem',
    actComplete: 'Semmed',
    actCancel: 'Ssefsex',
    closed: 'Yemdel',
  },
};

const STATUS_TEXT_CLASS: Record<AppointmentStatus, string> = {
  [AppointmentStatus.PENDING]: 'text-amber-300',
  [AppointmentStatus.CONFIRMED]: 'text-sky-300',
  [AppointmentStatus.COMPLETED]: 'text-emerald-300',
  [AppointmentStatus.CANCELLED]: 'text-rose-400',
};

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function DoctorDashboard({
  language,
  isAuthenticated,
  appointments,
  onLogin,
  onLogout,
  onUpdateStatus,
  onResetDemoData,
}: DoctorDashboardProps) {
  const isAr = language === Language.AR;
  const t = DASHBOARD_COPY[language];
  const statusLabels = STATUS_LABELS[language];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const todayISO = getTodayISO();

  const filterTabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: t.all },
    { key: AppointmentStatus.PENDING, label: statusLabels[AppointmentStatus.PENDING] },
    { key: AppointmentStatus.CONFIRMED, label: statusLabels[AppointmentStatus.CONFIRMED] },
    { key: AppointmentStatus.COMPLETED, label: statusLabels[AppointmentStatus.COMPLETED] },
    { key: AppointmentStatus.CANCELLED, label: statusLabels[AppointmentStatus.CANCELLED] },
  ];

  const formatMoney = (amount: number) =>
    isAr ? formatDZD(amount) : `${amount.toLocaleString('fr-FR')} DA`;

  const formatAptDate = (iso: string) => {
    if (iso === todayISO) return t.today;
    if (language === Language.AR) return formatDateArabic(iso);
    if (language === Language.KAB) return formatDateKabyle(iso);
    return iso;
  };

  const getAptServiceLabel = (apt: Appointment) => {
    const svc = getServiceById(apt.serviceId);
    if (language === Language.AR) return apt.serviceName;
    if (language === Language.KAB) return svc.kabyleName;
    return svc.frenchName;
  };

  const stats = useMemo(() => {
    const active = appointments.filter(
      (a) => a.appointmentStatus !== AppointmentStatus.CANCELLED
    );
    const todayCount = active.filter((a) => a.date === todayISO).length;
    const paidAppointments = active.filter(
      (a) => a.paymentStatus === PaymentStatus.PAID_EDAHABIA
    );
    const pendingPaymentAppointments = active.filter(
      (a) => a.paymentStatus === PaymentStatus.PENDING
    );

    const paidRevenue = paidAppointments.reduce((sum, a) => sum + a.priceDZD, 0);
    const pendingRevenue = pendingPaymentAppointments.reduce(
      (sum, a) => sum + a.priceDZD,
      0
    );

    return {
      todayCount,
      totalActive: active.length,
      paidCount: paidAppointments.length,
      pendingCount: pendingPaymentAppointments.length,
      paidRevenue,
      pendingRevenue,
    };
  }, [appointments, todayISO]);

  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...appointments]
      .sort((a, b) => `${b.date} ${b.timeSlot}`.localeCompare(`${a.date} ${a.timeSlot}`))
      .filter((apt) => {
        if (filterTab !== 'all' && apt.appointmentStatus !== filterTab) {
          return false;
        }
        if (!q) return true;
        const svc = getServiceById(apt.serviceId);
        return (
          apt.patientName.toLowerCase().includes(q) ||
          apt.patientPhone.toLowerCase().includes(q) ||
          apt.serviceName.toLowerCase().includes(q) ||
          svc.frenchName.toLowerCase().includes(q) ||
          svc.kabyleName.toLowerCase().includes(q) ||
          apt.receiptRef.toLowerCase().includes(q)
        );
      });
  }, [appointments, filterTab, searchQuery]);

  const triggerNotice = (msg: string) => {
    setFeedbackNotice(msg);
    window.setTimeout(() => {
      setFeedbackNotice((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === DEMO_DOCTOR_CREDENTIALS.email &&
      password.trim() === DEMO_DOCTOR_CREDENTIALS.password
    ) {
      setLoginError('');
      onLogin();
    } else {
      setLoginError(t.loginErr);
    }
  };

  const handleFillDemoLogin = () => {
    setEmail(DEMO_DOCTOR_CREDENTIALS.email);
    setPassword(DEMO_DOCTOR_CREDENTIALS.password);
    setLoginError('');
  };

  const handleStatusChange = (apt: Appointment, nextStatus: AppointmentStatus) => {
    onUpdateStatus(apt.id, nextStatus);
    if (language === Language.AR) {
      triggerNotice(`تم تحديث حالة موعد «${apt.patientName}» إلى: ${statusLabels[nextStatus]}`);
    } else if (language === Language.KAB) {
      triggerNotice(`Ttiɛad n « ${apt.patientName} » : ${statusLabels[nextStatus]}`);
    } else {
      triggerNotice(`Rendez-vous de « ${apt.patientName} » : ${statusLabels[nextStatus]}`);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="clinic-bg min-h-[calc(100vh-5rem)] flex items-center justify-center px-5 py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="glass-panel w-full max-w-md rounded-3xl p-7 sm:p-9"
        >
          <div className="flex items-center gap-3.5 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/20 border border-sky-400/50 text-sky-300 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" strokeWidth={1.8} />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white">{t.loginTitle}</h1>
              <p className="text-xs text-sky-200/75 mt-0.5">
                {CLINIC_INFO.name} · {isAr ? CLINIC_INFO.doctorName : CLINIC_INFO.doctorFrenchName}
              </p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="doctor-email"
                className="block text-sm font-medium text-sky-100 mb-1.5"
              >
                {t.email}
              </label>
              <input
                id="doctor-email"
                type="email"
                dir="ltr"
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setLoginError('');
                }}
                placeholder="doctor@elinedental.dz"
                className="glow-input w-full px-4 py-3 text-sm font-mono text-left rounded-xl"
              />
            </div>

            <div>
              <label
                htmlFor="doctor-password"
                className="block text-sm font-medium text-sky-100 mb-1.5"
              >
                {t.password}
              </label>
              <input
                id="doctor-password"
                type="password"
                dir="ltr"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setLoginError('');
                }}
                placeholder="••••"
                className="glow-input w-full px-4 py-3 text-sm font-mono text-left rounded-xl"
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-300 leading-relaxed" role="alert">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="glow-btn-primary w-full py-3.5 px-4 text-sm font-bold text-white rounded-full transition-all cursor-pointer"
            >
              {t.loginBtn}
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-sky-400/20 flex items-start justify-between gap-4">
            <div className="text-xs text-sky-200/80 space-y-1">
              <p className="font-semibold text-white">{t.demoTitle}</p>
              <p className="font-mono text-sky-300" dir="ltr">
                {DEMO_DOCTOR_CREDENTIALS.email}
              </p>
              <p className="font-mono text-sky-300" dir="ltr">
                Pass: {DEMO_DOCTOR_CREDENTIALS.password}
              </p>
            </div>
            <button
              type="button"
              onClick={handleFillDemoLogin}
              className="text-xs font-medium text-sky-300 hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.fillDemo}
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="clinic-bg min-h-[calc(100vh-5rem)] pb-20">
      <div className="border-b border-sky-400/20 bg-[#05112c]/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-sky-300 font-medium mb-1">
              {t.space} · {formatAptDate(todayISO) === t.today
                ? language === Language.AR
                  ? formatDateArabic(todayISO)
                  : language === Language.KAB
                  ? formatDateKabyle(todayISO)
                  : todayISO
                : todayISO}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t.greeting}
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                onResetDemoData();
                triggerNotice(t.resetNotice);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-sky-100 border border-sky-400/35 bg-slate-900/60 hover:bg-sky-500/15 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.reset}</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-rose-200 border border-rose-400/35 bg-rose-950/30 hover:bg-rose-500/20 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.logout}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="glass-panel rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-sky-400/20"
        >
          <div className="p-6">
            <p className="text-sm text-sky-200/80">{t.kpiToday}</p>
            <p className="mt-2 font-mono text-3xl font-bold text-white tabular-nums">
              {stats.todayCount}
            </p>
            <p className="mt-1.5 text-xs text-sky-200/60 tabular-nums">
              {`${t.kpiActivePrefix} ${stats.totalActive} ${t.kpiActiveSuffix}`}
            </p>
          </div>

          <div className="p-6">
            <p className="text-sm text-sky-200/80">{t.kpiRev}</p>
            <p className="mt-2 font-mono text-2xl xl:text-3xl font-bold text-sky-300 tabular-nums">
              {formatMoney(stats.paidRevenue)}
            </p>
            <p className="mt-1.5 text-xs text-sky-200/60">{t.kpiRevSub}</p>
          </div>

          <div className="p-6">
            <p className="text-sm text-sky-200/80">{t.kpiPaid}</p>
            <p className="mt-2 font-mono text-3xl font-bold text-emerald-300 tabular-nums">
              {stats.paidCount}
            </p>
            <p className="mt-1.5 text-xs text-sky-200/60 tabular-nums">
              {`${t.kpiVsPending} ${stats.pendingCount} ${t.kpiPendingWord}`}
            </p>
          </div>

          <div className="p-6">
            <p className="text-sm text-sky-200/80">{t.kpiPending}</p>
            <p className="mt-2 font-mono text-2xl xl:text-3xl font-bold text-amber-300 tabular-nums">
              {formatMoney(stats.pendingRevenue)}
            </p>
            <p className="mt-1.5 text-xs text-sky-200/60 tabular-nums">
              {`${stats.pendingCount} ${t.kpiUnpaidSuffix}`}
            </p>
          </div>
        </motion.section>

        <AnimatePresence>
          {feedbackNotice && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              role="status"
              className="mt-5 px-4 py-3 rounded-xl bg-sky-500/20 border border-sky-400/50 text-sm text-sky-100 flex items-center justify-between gap-4"
            >
              <span>{feedbackNotice}</span>
              <button
                type="button"
                onClick={() => setFeedbackNotice(null)}
                aria-label="Close"
                className="text-sky-200 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="glass-panel mt-8 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-sky-400/20 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex items-center gap-1 p-1 bg-slate-950/70 border border-sky-400/20 rounded-xl overflow-x-auto"
              role="tablist"
            >
              {filterTabs.map((tab) => {
                const active = filterTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilterTab(tab.key)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-sky-500/30 text-white border border-sky-400/50'
                        : 'text-sky-200/75 hover:text-white border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className={`w-4 h-4 text-sky-300/70 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                  isAr ? 'right-3.5' : 'left-3.5'
                }`}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className={`glow-input w-full py-2.5 text-sm rounded-xl ${
                  isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
                }`}
              />
            </div>
          </div>

          {filteredAppointments.length === 0 ? (
            <div className="py-16 px-6 text-center">
              <p className="font-display text-lg font-semibold text-white">{t.emptyTitle}</p>
              <button
                type="button"
                onClick={() => {
                  setFilterTab('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2 text-sm font-medium text-sky-200 border border-sky-400/40 rounded-full hover:bg-sky-500/20 transition-colors cursor-pointer"
              >
                {t.showAll}
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse min-w-[920px]">
                <thead>
                  <tr className="bg-slate-950/55 border-b border-sky-400/20 text-xs font-semibold text-sky-200/80">
                    <th className="py-3.5 px-5 text-start whitespace-nowrap">{t.thPatient}</th>
                    <th className="py-3.5 px-4 text-start whitespace-nowrap">{t.thService}</th>
                    <th className="py-3.5 px-4 text-start whitespace-nowrap">{t.thDate}</th>
                    <th className="py-3.5 px-4 text-end whitespace-nowrap">{t.thAmount}</th>
                    <th className="py-3.5 px-4 text-start whitespace-nowrap">{t.thPayment}</th>
                    <th className="py-3.5 px-4 text-start whitespace-nowrap">{t.thStatus}</th>
                    <th className="py-3.5 px-5 text-end whitespace-nowrap">{t.thActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sky-400/15 text-sm">
                  {filteredAppointments.map((apt) => (
                    <tr
                      key={apt.id}
                      className="hover:bg-sky-500/10 transition-colors"
                    >
                      <td className="py-4 px-5 align-middle">
                        <p className="font-semibold text-white whitespace-nowrap">
                          {apt.patientName}
                        </p>
                        <p className="text-xs text-sky-200/65 mt-0.5 font-mono tabular-nums whitespace-nowrap">
                          <span dir="ltr">{apt.patientPhone}</span>
                          <span className="mx-1.5 text-sky-500/40">·</span>
                          <span dir="ltr">{apt.receiptRef}</span>
                        </p>
                      </td>

                      <td className="py-4 px-4 align-middle text-sky-100 whitespace-nowrap">
                        {getAptServiceLabel(apt)}
                      </td>

                      <td className="py-4 px-4 align-middle whitespace-nowrap">
                        <p className="text-white font-medium">{formatAptDate(apt.date)}</p>
                        <p className="text-xs text-sky-300/80 font-mono tabular-nums mt-0.5">
                          {apt.timeSlot}
                        </p>
                      </td>

                      <td className="py-4 px-4 align-middle text-end font-mono font-bold text-white tabular-nums whitespace-nowrap">
                        {formatMoney(apt.priceDZD)}
                      </td>

                      <td className="py-4 px-4 align-middle whitespace-nowrap">
                        {apt.paymentStatus === PaymentStatus.PAID_EDAHABIA ? (
                          <div>
                            <p className="text-sm font-medium text-emerald-300">
                              {t.paidBadge}
                            </p>
                            {apt.paymentCardLast4 && (
                              <p
                                className="text-xs text-sky-200/60 font-mono tabular-nums mt-0.5"
                                dir="ltr"
                              >
                                •••• {apt.paymentCardLast4}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="text-sm font-medium text-amber-300">
                            {t.pendingBadge}
                          </span>
                        )}
                      </td>

                      <td className="py-4 px-4 align-middle whitespace-nowrap">
                        <span
                          className={`text-sm font-semibold ${
                            STATUS_TEXT_CLASS[apt.appointmentStatus]
                          }`}
                        >
                          {statusLabels[apt.appointmentStatus]}
                        </span>
                      </td>

                      <td className="py-4 px-5 align-middle text-end whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          {apt.appointmentStatus === AppointmentStatus.PENDING && (
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(apt, AppointmentStatus.CONFIRMED)
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-sky-200 bg-sky-500/20 border border-sky-400/40 hover:bg-sky-500/35 rounded-lg transition-colors cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>{t.actConfirm}</span>
                            </button>
                          )}

                          {(apt.appointmentStatus === AppointmentStatus.PENDING ||
                            apt.appointmentStatus === AppointmentStatus.CONFIRMED) && (
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(apt, AppointmentStatus.COMPLETED)
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-emerald-200 bg-emerald-500/20 border border-emerald-400/40 hover:bg-emerald-500/35 rounded-lg transition-colors cursor-pointer"
                            >
                              <CheckCheck className="w-3.5 h-3.5" />
                              <span>{t.actComplete}</span>
                            </button>
                          )}

                          {apt.appointmentStatus !== AppointmentStatus.CANCELLED &&
                            apt.appointmentStatus !== AppointmentStatus.COMPLETED && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleStatusChange(apt, AppointmentStatus.CANCELLED)
                                }
                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-rose-200 bg-rose-500/15 border border-rose-400/35 hover:bg-rose-500/30 rounded-lg transition-colors cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                                <span>{t.actCancel}</span>
                              </button>
                            )}

                          {(apt.appointmentStatus === AppointmentStatus.COMPLETED ||
                            apt.appointmentStatus === AppointmentStatus.CANCELLED) && (
                            <span className="text-xs text-sky-200/40 px-2">{t.closed}</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
