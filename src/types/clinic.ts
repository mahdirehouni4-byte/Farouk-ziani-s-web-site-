export enum Language {
  AR = 'ar',
  FR = 'fr',
  KAB = 'kab',
}

export enum ActiveSpace {
  PATIENT = 'patient',
  DOCTOR = 'doctor',
}

export enum ServiceId {
  CONSULTATION = 'consultation',
  CLEANING = 'cleaning',
  CARIES = 'caries',
  EXTRACTION = 'extraction',
  ROOT_CANAL = 'root_canal',
  WHITENING = 'whitening',
}

export enum AppointmentStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum PaymentStatus {
  PAID_EDAHABIA = 'paid_edahabia',
  PENDING = 'pending',
}

export interface DentalService {
  id: ServiceId;
  index: string;
  name: string;
  frenchName: string;
  kabyleName: string;
  shortName: string;
  description: string;
  details: string[];
  priceDZD: number;
  durationMinutes: number;
  durationLabel: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface Appointment {
  id: string;
  receiptRef: string;
  serviceId: ServiceId;
  serviceName: string;
  priceDZD: number;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm
  patientName: string;
  patientPhone: string;
  notes?: string;
  paymentStatus: PaymentStatus;
  paymentCardLast4?: string;
  cardholderName?: string;
  appointmentStatus: AppointmentStatus;
  createdAt: string;
}

export interface AvailableDateOption {
  iso: string;
  dayName: string;
  dayNumber: string;
  monthName: string;
  isToday: boolean;
}
