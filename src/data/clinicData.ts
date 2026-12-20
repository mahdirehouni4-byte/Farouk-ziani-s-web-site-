import {
  Appointment,
  AppointmentStatus,
  AvailableDateOption,
  DentalService,
  PaymentStatus,
  ServiceId,
} from '../types/clinic';

export const HERO_IMAGE_URL = '/src/assets/images/hero_dental_clinic_1797793022250.jpg';

export const CLINIC_INFO = {
  name: 'Eline Dental',
  arabicName: 'إيلين دنتال',
  fullName: 'عيادة إيلين دنتال — الدكتور فاروق زياني، أزفون',
  location: 'أزفون، تيزي وزو',
  street: '237 مسكن تساهمي تيفريست (237 LSP Tifrest)، أزفون، تيزي وزو',
  phone: '0554 70 18 80',
  phoneHref: 'tel:+213554701880',
  whatsappHref: 'https://wa.me/213554701880',
  email: 'contact@elinedental.dz',
  hours: 'يومياً ما عدا الجمعة · 09:00 – 12:30 ثم 13:30 – 17:00',
  hoursShort: 'السبت – الخميس · 09:00–12:30 و 13:30–17:00',
  doctorName: 'د. فاروق زياني',
  doctorFrenchName: 'Dr Farouk Ziani',
  doctorSpecialty: 'طبيب وجراح أسنان — أزفون، تيزي وزو',
  demoNotice: 'نموذج تجريبي: الأسعار إرشادية ولا يتم إجراء أي دفع حقيقي.',
};

export const DEMO_DOCTOR_CREDENTIALS = {
  email: 'doctor@elinedental.dz',
  password: '2026',
};

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: ServiceId.CONSULTATION,
    index: '01',
    name: 'استشارة وفحص شامل',
    frenchName: 'Consultation et examen',
    kabyleName: 'Asenqed d usekyed',
    shortName: 'استشارة وفحص',
    description:
      'فحص سريري متكامل للأسنان واللثة مع تشخيص دقيق وخطة علاجية واضحة قبل أي تدخل.',
    details: [
      'تقييم شامل لصحة الفم والأسنان',
      'تحديد الأولويات العلاجية بدقة',
      'شرح التكلفة والمدة المقترحة لكل مرحلة',
    ],
    priceDZD: 1500,
    durationMinutes: 30,
    durationLabel: '30 دقيقة',
  },
  {
    id: ServiceId.CLEANING,
    index: '02',
    name: 'تنظيف الأسنان وإزالة الجير',
    frenchName: 'Détartrage',
    kabyleName: 'Asizdeg n tuɣmas',
    shortName: 'إزالة الجير',
    description:
      'جلسة تنظيف لطيفة لإزالة الجير والتصبغات السطحية وتلميع المينا للحفاظ على صحة اللثة.',
    details: [
      'إزالة الترسبات الجيرية فوق وتحت اللثة',
      'تلميع سطح المينا لإزالة التصبغات',
      'إرشادات عملية للعناية اليومية باللثة',
    ],
    priceDZD: 4000,
    durationMinutes: 45,
    durationLabel: '45 دقيقة',
    imageUrl: '/src/assets/images/service_cleaning_1797793021018.jpg',
    imageAlt: 'غرفة تنظيف الأسنان الحديثة في عيادة إيلين دنتال',
    featured: true,
  },
  {
    id: ServiceId.CARIES,
    index: '03',
    name: 'علاج التسوس',
    frenchName: 'Soin de carie',
    kabyleName: 'Adawi n turṣit',
    shortName: 'علاج التسوس',
    description:
      'تنظيف دقيق للتسوس تحت تخدير موضعي لطيف مع حشو تجميلي مطابق للون السن الطبيعي.',
    details: [
      'تخدير موضعي مريح دون ألم',
      'إزالة التسوس مع الحفاظ على بنية السن السليمة',
      'ترميم بحشوة تجميلية متينة بلون السن',
    ],
    priceDZD: 5000,
    durationMinutes: 45,
    durationLabel: '45 دقيقة',
  },
  {
    id: ServiceId.EXTRACTION,
    index: '04',
    name: 'خلع السن',
    frenchName: 'Extraction',
    kabyleName: 'Tukksa n tuɣmest',
    shortName: 'خلع السن',
    description:
      'إجراء آمن وسريع تحت تخدير موضعي كامل مع متابعة دقيقة وتوجيهات واضحة للشفاء السريع.',
    details: [
      'تخدير موضعي كامل لمنطقة السن',
      'خلع لطيف بأدوات معقمة وفق المعايير الطبية',
      'توجيهات مكتوبة للعناية بعد الإجراء',
    ],
    priceDZD: 3000,
    durationMinutes: 30,
    durationLabel: '30 دقيقة',
  },
  {
    id: ServiceId.ROOT_CANAL,
    index: '05',
    name: 'سحب العصب وعلاج الجذور',
    frenchName: 'Dévitalisation',
    kabyleName: 'Adawi n yiẓuran',
    shortName: 'سحب العصب',
    description:
      'علاج جذور السن بدقة عالية لإنقاذ السن الطبيعي وإزالة الألم والالتهاب بشكل دائم.',
    details: [
      'تنظيف وتعقيم القنوات الجذرية بالكامل',
      'حشو القنوات بمواد طبية محكمة الإغلاق',
      'حماية السن وتجهيزه للترميم النهائي',
    ],
    priceDZD: 8000,
    durationMinutes: 60,
    durationLabel: 'ساعة واحدة',
    imageUrl: '/src/assets/images/service_implants_1797793022564.jpg',
    imageAlt: 'أدوات دقيقة لمعالجة جذور وترميم الأسنان في عيادة إيلين دنتال',
    featured: true,
  },
  {
    id: ServiceId.WHITENING,
    index: '06',
    name: 'تبييض الأسنان',
    frenchName: 'Blanchiment',
    kabyleName: 'Asimlel n tuɣmas',
    shortName: 'تبييض الأسنان',
    description:
      'تفتيح آمن لدرجة لون الأسنان خلال جلسة واحدة مع حماية كاملة للثة وتقليل الحساسية.',
    details: [
      'تحديد درجة البياض الحالية قبل الجلسة',
      'عزل وحماية اللثة بطبقة واقية مخصصة',
      'تفتيح متجانس وطبيعي لابتسامتك',
    ],
    priceDZD: 20000,
    durationMinutes: 60,
    durationLabel: 'ساعة واحدة',
    imageUrl: '/src/assets/images/service_whitening_1797793022321.jpg',
    imageAlt: 'دليل درجات بياض الأسنان الخزفية في عيادة إيلين دنتال',
    featured: true,
  },
];

// Exact schedule slots matching clinic opening hours: 09:00–12:30 and 13:30–17:00
export const ALL_TIME_SLOTS: string[] = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
];

const ARABIC_DAYS = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
];

const ARABIC_MONTHS = [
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

export function toLocalISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayISO(): string {
  return toLocalISODate(new Date());
}

export function getOffsetDateISO(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  // Skip Friday (day 5) since Eline Dental is closed on Fridays
  if (d.getDay() === 5) {
    d.setDate(d.getDate() + (daysFromToday >= 0 ? 1 : -1));
  }
  return toLocalISODate(d);
}

export function getUpcomingDates(count = 10): AvailableDateOption[] {
  const options: AvailableDateOption[] = [];
  const cursor = new Date();
  const todayISO = toLocalISODate(cursor);

  while (options.length < count) {
    if (cursor.getDay() !== 5) {
      const iso = toLocalISODate(cursor);
      options.push({
        iso,
        dayName: ARABIC_DAYS[cursor.getDay()],
        dayNumber: String(cursor.getDate()).padStart(2, '0'),
        monthName: ARABIC_MONTHS[cursor.getMonth()],
        isToday: iso === todayISO,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return options;
}

export function formatDateArabic(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dateObj = new Date(y, m - 1, d);
  const dayName = ARABIC_DAYS[dateObj.getDay()];
  const monthName = ARABIC_MONTHS[dateObj.getMonth()];
  return `${dayName} ${d} ${monthName} ${y}`;
}

export const KABYLE_DAYS = [
  'Acer',
  'Arim',
  'Aram',
  'Ahad',
  'Amhad',
  'Sem',
  'Sed',
];

export const KABYLE_DAYS_SHORT = [
  'Ace',
  'Ari',
  'Ara',
  'Aha',
  'Amh',
  'Sem',
  'Sed',
];

export const KABYLE_MONTHS = [
  'Yennayer',
  'Furar',
  'Meɣres',
  'Yebrir',
  'Mayyu',
  'Yunyu',
  'Yulyu',
  'Ɣuct',
  'Ctember',
  'Tuber',
  'Wamber',
  'Dujember',
];

export const KABYLE_MONTHS_SHORT = [
  'Yen.',
  'Fur.',
  'Meɣ.',
  'Yeb.',
  'May.',
  'Yun.',
  'Yul.',
  'Ɣuc.',
  'Cte.',
  'Tub.',
  'Wam.',
  'Duj.',
];

export function formatDateKabyle(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dateObj = new Date(y, m - 1, d);
  return `${KABYLE_DAYS[dateObj.getDay()]} ${d} ${KABYLE_MONTHS[dateObj.getMonth()]} ${y}`;
}

export function getServiceById(id: ServiceId): DentalService {
  return DENTAL_SERVICES.find((s) => s.id === id) ?? DENTAL_SERVICES[1];
}

export function buildSeedAppointments(): Appointment[] {
  const today = getTodayISO();
  const nextWorkday = getOffsetDateISO(1);
  const twoDaysLater = getOffsetDateISO(2);
  const prevWorkday = getOffsetDateISO(-1);

  return [
    {
      id: 'apt-seed-1',
      receiptRef: 'ELD-2026-4812',
      serviceId: ServiceId.CLEANING,
      serviceName: 'تنظيف الأسنان وإزالة الجير',
      priceDZD: 4000,
      date: today,
      timeSlot: '11:00',
      patientName: 'أمينة بوزيد',
      patientPhone: '0551 43 18 90',
      notes: 'تنظيف دوري وإزالة الجير.',
      paymentStatus: PaymentStatus.PAID_EDAHABIA,
      paymentCardLast4: '7419',
      cardholderName: 'AMINA BOUZID',
      appointmentStatus: AppointmentStatus.CONFIRMED,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
    },
    {
      id: 'apt-seed-2',
      receiptRef: 'ELD-2026-4819',
      serviceId: ServiceId.CARIES,
      serviceName: 'علاج التسوس',
      priceDZD: 5000,
      date: today,
      timeSlot: '14:30',
      patientName: 'يوسف منصوري',
      patientPhone: '0662 19 84 05',
      paymentStatus: PaymentStatus.PAID_EDAHABIA,
      paymentCardLast4: '3904',
      cardholderName: 'YOUCEF MANSOURI',
      appointmentStatus: AppointmentStatus.PENDING,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      id: 'apt-seed-3',
      receiptRef: 'ELD-2026-4824',
      serviceId: ServiceId.WHITENING,
      serviceName: 'تبييض الأسنان',
      priceDZD: 20000,
      date: nextWorkday,
      timeSlot: '11:00',
      patientName: 'نادية قاسمي',
      patientPhone: '0770 88 21 63',
      notes: 'جلسة تبييض كاملة قبل مناسبة عائلية.',
      paymentStatus: PaymentStatus.PENDING,
      appointmentStatus: AppointmentStatus.CONFIRMED,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    },
    {
      id: 'apt-seed-4',
      receiptRef: 'ELD-2026-4795',
      serviceId: ServiceId.ROOT_CANAL,
      serviceName: 'سحب العصب وعلاج الجذور',
      priceDZD: 8000,
      date: nextWorkday,
      timeSlot: '14:30',
      patientName: 'رياض حمداني',
      patientPhone: '0554 90 12 44',
      paymentStatus: PaymentStatus.PAID_EDAHABIA,
      paymentCardLast4: '8821',
      cardholderName: 'RIAD HAMDANI',
      appointmentStatus: AppointmentStatus.PENDING,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
    {
      id: 'apt-seed-5',
      receiptRef: 'ELD-2026-4761',
      serviceId: ServiceId.CONSULTATION,
      serviceName: 'استشارة وفحص شامل',
      priceDZD: 1500,
      date: prevWorkday,
      timeSlot: '10:00',
      patientName: 'سلمى بلقاسم',
      patientPhone: '0661 32 77 18',
      paymentStatus: PaymentStatus.PAID_EDAHABIA,
      paymentCardLast4: '5103',
      cardholderName: 'SALMA BELKACEM',
      appointmentStatus: AppointmentStatus.COMPLETED,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    },
    {
      id: 'apt-seed-6',
      receiptRef: 'ELD-2026-4830',
      serviceId: ServiceId.EXTRACTION,
      serviceName: 'خلع السن',
      priceDZD: 3000,
      date: twoDaysLater,
      timeSlot: '16:00',
      patientName: 'وليد زروقي',
      patientPhone: '0771 54 09 28',
      paymentStatus: PaymentStatus.PENDING,
      appointmentStatus: AppointmentStatus.CANCELLED,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    },
  ];
}
