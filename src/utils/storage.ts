import { Appointment } from '../types/clinic';
import { buildSeedAppointments } from '../data/clinicData';

const APPOINTMENTS_KEY = 'elinedental_appointments_v2';
const DOCTOR_AUTH_KEY = 'elinedental_doctor_session_v2';

export function loadAppointments(): Appointment[] {
  try {
    const raw = window.localStorage.getItem(APPOINTMENTS_KEY);
    if (!raw) {
      const seed = buildSeedAppointments();
      window.localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Fallback to seed if storage is unavailable or corrupted
  }
  return buildSeedAppointments();
}

export function saveAppointments(appointments: Appointment[]): void {
  try {
    window.localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function resetSeedAppointments(): Appointment[] {
  const seed = buildSeedAppointments();
  saveAppointments(seed);
  return seed;
}

export function loadDoctorSession(): boolean {
  try {
    return window.localStorage.getItem(DOCTOR_AUTH_KEY) === 'authenticated';
  } catch {
    return false;
  }
}

export function saveDoctorSession(authenticated: boolean): void {
  try {
    if (authenticated) {
      window.localStorage.setItem(DOCTOR_AUTH_KEY, 'authenticated');
    } else {
      window.localStorage.removeItem(DOCTOR_AUTH_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function formatDZD(amount: number): string {
  return `${amount.toLocaleString('fr-DZ')} د.ج`;
}

export function formatCardNumberInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatExpiryInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export function formatAlgerianPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  if (digits.length <= 8) return `${digits.slice(0, 4)} ${digits.slice(4, 6)} ${digits.slice(6)}`;
  return `${digits.slice(0, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)} ${digits.slice(8)}`;
}

export function generateReceiptRef(): string {
  const year = new Date().getFullYear();
  const num = Math.floor(1000 + Math.random() * 9000);
  return `ELD-${year}-${num}`;
}
