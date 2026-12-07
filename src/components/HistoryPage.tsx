'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, Download, Trash2 } from 'lucide-react';
import {
  clearBookingHistory,
  getBookingHistory,
  type StoredBooking,
} from '../utils/bookingHistory';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { downloadReceiptPdf } from '../utils/receiptPdf';

interface HistoryPageProps {
  onBackHome: () => void;
}

export function HistoryPage({ onBackHome }: HistoryPageProps) {
  const [history, setHistory] = useState<StoredBooking[]>([]);
  const [mounted, setMounted] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);
  const [confirmText, setConfirmText] = useState('');

  useEffect(() => {
    const sync = () => setHistory(getBookingHistory());
    sync();
    setMounted(true);
    window.addEventListener('booking-history-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('booking-history-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleConfirmClear = () => {
    if (confirmText.trim() !== 'Delete') return;
    clearBookingHistory();
    setHistory([]);
    setShowClearModal(false);
    setConfirmText('');
  };

  return (
    <section className="min-h-[70vh] border-b border-[#E2E7E4] bg-[#F9FAF9]">
      <div className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#1E4740] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Practice
        </button>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-[#1E4740]">
              Your Browser Records
            </p>
            <h1 className="font-display mt-2 text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A]">
              Appointment History
            </h1>
            <p className="mt-2 text-[14.5px] text-[#53605B]">
              Appointments booked from this browser are saved locally so you can
              review details or download your PDF receipt anytime.
            </p>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setConfirmText('');
                setShowClearModal(true);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D92D20]/40 bg-white px-4 py-2 text-[13px] font-medium text-[#B42318] transition-colors hover:bg-[#FEF3F2]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Clear History
            </button>
          )}
        </div>

        {!mounted ? (
          <div className="mt-8 space-y-4">
            <div className="h-32 animate-pulse rounded-sm border border-[#E2E7E4] bg-white" />
          </div>
        ) : history.length === 0 ? (
          <div className="mt-10 rounded-sm border border-[#E2E7E4] bg-white p-8 text-center">
            <p className="text-[15px] font-medium text-[#171C1A]">
              No appointment history found on this browser.
            </p>
            <p className="mt-1.5 text-[13.5px] text-[#53605B]">
              Once you book an appointment, it will appear here automatically.
            </p>
            <button
              type="button"
              onClick={onBackHome}
              className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#1E4740] px-5 py-2 text-[13.5px] font-medium text-white hover:bg-[#173832]"
            >
              Book an Appointment
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {history.map((item) => (
              <article
                key={item.referenceCode}
                className="rounded-sm border border-[#E2E7E4] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E7E4] pb-4">
                  <div>
                    <p className="text-[12.5px] font-medium text-[#1E4740] tabular-nums">
                      Reference {item.referenceCode}
                    </p>
                    <h2 className="font-display mt-1 text-[22px] font-medium text-[#171C1A]">
                      {item.serviceTitle}
                    </h2>
                    <p className="mt-0.5 text-[13.5px] text-[#53605B]">
                      {item.clinicName} · {item.preferredDateLabel} ·{' '}
                      {item.timeSlotLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadReceiptPdf(item)}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#1E4740] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#173832] sm:w-auto"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Receipt (PDF)
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px]">
                  <a
                    href={buildGoogleCalendarUrl({
                      title: `Appointment: ${item.serviceTitle}`,
                      description: `Booking Reference: ${item.referenceCode}\nClinic: ${item.clinicName}`,
                      location:
                        item.modality === 'in-person'
                          ? item.clinicAddress
                          : 'Telepsychiatry Video Consultation',
                      dateIso: item.preferredDateIso,
                      timeRange: item.preferredTimeRange,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#1E4740] hover:underline"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Add to Google Calendar
                  </a>
                  <span className="text-[#CBD5D0]">|</span>
                  <button
                    type="button"
                    onClick={() =>
                      downloadIcsFile({
                        title: `Appointment: ${item.serviceTitle}`,
                        description: `Booking Reference: ${item.referenceCode}\nClinic: ${item.clinicName}`,
                        location:
                          item.modality === 'in-person'
                            ? item.clinicAddress
                            : 'Telepsychiatry Video Consultation',
                        dateIso: item.preferredDateIso,
                        timeRange: item.preferredTimeRange,
                      })
                    }
                    className="font-medium text-[#53605B] hover:text-[#171C1A] hover:underline"
                  >
                    Download .ics
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {showClearModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-history-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="w-full max-w-md rounded-sm border border-[#E2E7E4] bg-white p-6 shadow-lg">
            <h2
              id="clear-history-title"
              className="font-display text-[22px] font-medium text-[#171C1A]"
            >
              Clear Appointment History?
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#53605B]">
              This will permanently remove all saved appointment receipts from
              this browser. Type{' '}
              <span className="font-semibold text-[#171C1A]">Delete</span> below
              to confirm.
            </p>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder='Type "Delete" to confirm'
              className="mt-4 w-full rounded-md border border-[#CBD5D0] px-3.5 py-2.5 text-[14px] text-[#171C1A] focus:border-[#1E4740] focus:outline-none"
            />
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowClearModal(false);
                  setConfirmText('');
                }}
                className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#CBD5D0] px-4 py-2 text-[13.5px] font-medium text-[#53605B] hover:text-[#171C1A]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={confirmText.trim() !== 'Delete'}
                onClick={handleConfirmClear}
                className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#B42318] px-4 py-2 text-[13.5px] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45 hover:bg-[#912018]"
              >
                Delete History
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
