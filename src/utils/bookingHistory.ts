import type { ReceiptData } from './receiptPdf';

export interface StoredBooking extends ReceiptData {
  preferredDateIso: string;
  preferredTimeRange: string;
  bookedAt: string;
}

const STORAGE_KEY = 'clinic_booking_history_v1';

export function getBookingHistory(): StoredBooking[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredBooking[]) : [];
  } catch {
    return [];
  }
}

export function saveBookingToHistory(booking: StoredBooking): StoredBooking[] {
  const existing = getBookingHistory();
  const updated = [booking, ...existing.filter((b) => b.referenceCode !== booking.referenceCode)];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('booking-history-updated'));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function clearBookingHistory(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('booking-history-updated'));
  } catch {
    // Ignore storage errors
  }
}
