'use client';

import {
  type FormEvent,
  type RefObject,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { saveBookingToHistory } from '../utils/bookingHistory';
import { downloadReceiptPdf } from '../utils/receiptPdf';
import {
  CLINICAL_SERVICES,
  CLINIC_LOCATIONS,
  PRACTICE_INFO,
} from '../data/practiceData';

interface ContactFormSectionProps {
  selectedClinicId: string;
  onSelectClinic: (clinicId: string) => void;
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

type VisitModality = 'in-person' | 'telehealth';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
}

interface SubmittedRequest {
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  modality: VisitModality;
  clinicName: string;
  clinicAddress: string;
  serviceTitle: string;
  preferredDateLabel: string;
  timeSlotLabel: string;
  preferredDateIso: string;
  preferredTimeRange: string;
  notes: string;
}

interface UpcomingClinicDate {
  value: string;
  dayShort: string;
  dateLabel: string;
  fullLabel: string;
}

function getUpcomingClinicDates(
  openDays: number[],
  count: number
): UpcomingClinicDate[] {
  const results: UpcomingClinicDate[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);

  let guard = 0;
  while (results.length < count && guard < 90) {
    guard += 1;
    if (openDays.includes(cursor.getDay())) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, '0');
      const day = String(cursor.getDate()).padStart(2, '0');
      results.push({
        value: `${year}-${month}-${day}`,
        dayShort: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        dateLabel: cursor.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
        fullLabel: cursor.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return results;
}

function isDateOpenForClinic(dateStr: string, openDays: number[]): boolean {
  if (!dateStr) return false;
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  return openDays.includes(parsed.getDay());
}

export function ContactFormSection({
  selectedClinicId,
  onSelectClinic,
  selectedServiceId,
  onServiceChange,
  nameInputRef,
}: ContactFormSectionProps) {
  const activeClinic =
    CLINIC_LOCATIONS.find((c) => c.id === selectedClinicId) ??
    CLINIC_LOCATIONS[0];

  const availableDates = useMemo(
    () => getUpcomingClinicDates(activeClinic.openDays, 6),
    [activeClinic.openDays]
  );

  const [modality, setModality] = useState<VisitModality>('in-person');
  const [preferredDate, setPreferredDate] = useState<string>(
    availableDates[0]?.value ?? ''
  );
  const [selectedSlotId, setSelectedSlotId] = useState<string>(
    activeClinic.timeSlots[0]?.id ?? ''
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedRequest | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [slotTakenError, setSlotTakenError] = useState<string | null>(null);

  // Sync valid date and clinic-specific opening time slot whenever clinic changes
  useEffect(() => {
    setPreferredDate(availableDates[0]?.value ?? '');
    setSelectedSlotId(activeClinic.timeSlots[0]?.id ?? '');
    setErrors((prev) => ({ ...prev, preferredDate: undefined }));
    if (submitted) {
      setSubmitted(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeClinic.id]);

  useEffect(() => {
    if (!isSubmitting) {
      setSubmitProgress(0);
      return;
    }
    setSubmitProgress(2);
    const interval = window.setInterval(() => {
      setSubmitProgress((prev) => {
        if (prev >= 94) return 94;
        // Pace smoothly through 0->35 (slot check), 35->68 (booking saved), 68->94 (email & calendar)
        const step =
          prev < 35
            ? 1.4
            : prev < 68
              ? 1.1
              : Math.max(0.25, (94 - prev) * 0.035);
        return Math.min(94, Math.round((prev + step) * 10) / 10);
      });
    }, 65);
    return () => window.clearInterval(interval);
  }, [isSubmitting]);

  useEffect(() => {
    if (submitted) {
      setSubmitted(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedServiceId]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian phone number (with or without +91).';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select an available date.';
    } else if (!isDateOpenForClinic(preferredDate, activeClinic.openDays)) {
      nextErrors.preferredDate = `${activeClinic.name} is open ${activeClinic.openDaysLabel}. Please choose an open date or select another clinic.`;
    }
    return nextErrors;
  };

  const handleCustomDateChange = (nextValue: string) => {
    setPreferredDate(nextValue);
    if (nextValue && !isDateOpenForClinic(nextValue, activeClinic.openDays)) {
      setErrors((prev) => ({
        ...prev,
        preferredDate: `${activeClinic.name} is open ${activeClinic.openDaysLabel}. Select one of the open dates above or switch clinics.`,
      }));
    } else {
      setErrors((prev) => ({ ...prev, preferredDate: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const matchedService =
      CLINICAL_SERVICES.find((s) => s.id === selectedServiceId) ??
      CLINICAL_SERVICES[0];
    const matchedSlot =
      activeClinic.timeSlots.find((s) => s.id === selectedSlotId) ??
      activeClinic.timeSlots[0];

    const parsedDate = new Date(`${preferredDate}T12:00:00`);
    const preferredDateLabel = Number.isNaN(parsedDate.getTime())
      ? preferredDate
      : parsedDate.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });

    setIsSubmitting(true);
    setSubmitFailed(false);
    setSlotTakenError(null);

    try {
      const response = await fetch('/api/book-appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: fullName.trim(),
          patientEmail: email.trim(),
          patientPhone: phone.trim(),
          clinicId: activeClinic.id,
          clinicName: activeClinic.name,
          serviceId: matchedService.id,
          serviceName: matchedService.title,
          preferredDate,
          preferredTime: `${matchedSlot.label} (${matchedSlot.range})`,
          notes: notes.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        allFailed?: boolean;
        slotTaken?: boolean;
        error?: string;
        bookingId?: string;
      };

      if (response.status === 409 || data.slotTaken) {
        setSlotTakenError(
          data.error ||
            'This time slot is already booked. Please select another date or time slot.'
        );
        return;
      }

      if (!response.ok || data.allFailed || !data.ok) {
        setSubmitFailed(true);
        return;
      }

      const referenceCode = data.bookingId
        ? data.bookingId.slice(0, 8).toUpperCase()
        : `CL-${Math.floor(100000 + Math.random() * 900000)}`;

      const confirmedBooking = {
        referenceCode,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        modality,
        clinicName: activeClinic.name,
        clinicAddress: `${activeClinic.addressLine1}, ${activeClinic.addressLine2}`,
        serviceTitle: matchedService.title,
        preferredDateLabel,
        preferredDateIso: preferredDate,
        preferredTimeRange: matchedSlot.range,
        timeSlotLabel: `${matchedSlot.label} (${matchedSlot.range})`,
        notes: notes.trim(),
      };

      saveBookingToHistory({
        ...confirmedBooking,
        bookedAt: new Date().toISOString(),
      });

      setSubmitProgress(100);
      await new Promise((resolve) => window.setTimeout(resolve, 350));
      setSubmitted(confirmedBooking);
    } catch {
      setSubmitFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
  };

  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="contact-form-heading"
      className="bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 4 columns: Clinic schedule reference & privacy notice */}
          <div className="min-w-0 lg:col-span-4">
            <p className="text-[13px] font-medium text-[#1E4740]">
              Appointment &amp; Contact Form
            </p>
            <h2
              id="contact-form-heading"
              className="font-display mt-2.5 text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A] sm:mt-3"
            >
              Book according to your preferred clinic’s hours.
            </h2>

            <p className="mt-4 text-[14.5px] leading-[1.7] text-[#53605B]">
              Each clinic maintains dedicated consultation days and opening hours.
              Choose a clinic to see its open dates and appointment windows
              automatically.
            </p>

            {/* Active clinic summary box */}
            <div className="mt-8 rounded-sm border border-[#E2E7E4] bg-[#F9FAF9] p-5">
              <p className="text-[12px] font-medium text-[#1E4740]">
                Selected Clinic Schedule
              </p>
              <p className="font-display mt-1 text-[22px] font-medium text-[#171C1A]">
                {activeClinic.name}
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-[13px] leading-relaxed text-[#53605B]">
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E4740]"
                  aria-hidden="true"
                />
                <span>
                  {activeClinic.addressLine1}, {activeClinic.addressLine2}
                </span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-[13px] font-medium text-[#171C1A] tabular-nums">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-[#1E4740]"
                  aria-hidden="true"
                />
                <span>
                  {activeClinic.openDaysLabel} · {activeClinic.openingHoursLabel}
                </span>
              </p>
              <div className="mt-3 space-y-1.5 border-t border-[#E2E7E4] pt-3 text-[13px]">
                <a
                  href={`tel:${activeClinic.phone.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-2 text-[#171C1A] transition-colors hover:text-[#1E4740] tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#1E4740]" aria-hidden="true" />
                  <span>{activeClinic.phone}</span>
                </a>
                <a
                  href={`mailto:${PRACTICE_INFO.email}`}
                  className="flex items-center gap-2 text-[#53605B] transition-colors hover:text-[#1E4740]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#1E4740]" aria-hidden="true" />
                  <span className="truncate">{PRACTICE_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* All 3 clinics weekly schedule comparison */}
            <div className="mt-6 border-t border-[#E2E7E4] pt-5">
              <h3 className="text-[12.5px] font-medium text-[#6E7B76]">
                All Clinic Opening Hours
              </h3>
              <dl className="mt-3 divide-y divide-[#E2E7E4]/80 text-[13px]">
                {CLINIC_LOCATIONS.map((clinic) => {
                  const isCurrent = clinic.id === activeClinic.id;
                  return (
                    <div
                      key={clinic.id}
                      className="flex items-baseline justify-between gap-3 py-2.5"
                    >
                      <dt
                        className={
                          isCurrent
                            ? 'font-semibold text-[#1E4740]'
                            : 'text-[#171C1A]'
                        }
                      >
                        {clinic.shortName}
                      </dt>
                      <dd className="text-right text-[#53605B] tabular-nums">
                        {clinic.scheduleSummary}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <p className="mt-6 text-[12.5px] leading-relaxed text-[#6E7B76]">
              For urgent mental health support in India, call{' '}
              <span className="font-semibold text-[#171C1A] tabular-nums">
                14416
              </span>{' '}
              (Tele-MANAS 24×7 Helpline),{' '}
              <span className="font-semibold text-[#171C1A] tabular-nums">
                112
              </span>{' '}
              (National Emergency), or{' '}
              <span className="font-semibold text-[#171C1A] tabular-nums">
                108
              </span>{' '}
              (Medical Ambulance).
            </p>
          </div>

          {/* Right 8 columns: Dynamic Clinic-Aware Contact & Booking Form */}
          <div className="min-w-0 lg:col-span-8">
            <div className="rounded-sm border border-[#E2E7E4] bg-[#F9FAF9] p-5 sm:p-7 lg:p-10">
              {submitted ? (
                <div role="status" aria-live="polite" className="space-y-5 sm:space-y-6">
                  <div className="flex items-start gap-3 sm:gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4740] sm:h-6 sm:w-6"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-medium text-[#1E4740] tabular-nums sm:text-[13px]">
                        Request Prepared · Reference {submitted.referenceCode}
                      </p>
                      <h3 className="font-display mt-1 break-words text-[23px] font-medium leading-tight text-[#171C1A] sm:text-[28px]">
                        Thank you, {submitted.fullName}.
                      </h3>
                      <p className="mt-2 break-words text-[14px] leading-relaxed text-[#53605B] sm:text-[14.5px]">
                        Your appointment inquiry for{' '}
                        <span className="font-medium text-[#171C1A]">
                          {submitted.clinicName}
                        </span>{' '}
                        has been received. Expect a confidential response at{' '}
                        <span className="break-all font-medium text-[#171C1A]">
                          {submitted.email}
                        </span>{' '}
                        within one business day.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#E2E7E4] border-y border-[#E2E7E4] bg-[#FFFFFF] px-4 text-[13.5px] sm:px-5 sm:text-[14px]">
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Clinic Location</dt>
                      <dd className="min-w-0 sm:col-span-2">
                        <span className="block font-medium text-[#171C1A]">
                          {submitted.clinicName}
                        </span>
                        <span className="block break-words text-[12.5px] text-[#53605B]">
                          {submitted.modality === 'in-person'
                            ? submitted.clinicAddress
                            : 'Telepsychiatry Video Consultation (Across India)'}
                        </span>
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Treatment Focus</dt>
                      <dd className="min-w-0 break-words font-medium text-[#171C1A] sm:col-span-2">
                        {submitted.serviceTitle}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Selected Clinic Date</dt>
                      <dd className="font-medium text-[#171C1A] sm:col-span-2">
                        {submitted.preferredDateLabel}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Opening Time Slot</dt>
                      <dd className="font-medium text-[#171C1A] tabular-nums sm:col-span-2">
                        {submitted.timeSlotLabel}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Telephone</dt>
                      <dd className="font-medium text-[#171C1A] tabular-nums sm:col-span-2">
                        {submitted.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="grid grid-cols-1 gap-2.5 pt-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                    <a
                      href={buildGoogleCalendarUrl({
                        title: `Appointment: ${submitted.serviceTitle}`,
                        description: `Booking Reference: ${submitted.referenceCode}\nClinic: ${submitted.clinicName}\nNotes: ${submitted.notes || 'None'}`,
                        location:
                          submitted.modality === 'in-person'
                            ? submitted.clinicAddress
                            : 'Telepsychiatry Video Consultation',
                        dateIso: submitted.preferredDateIso,
                        timeRange: submitted.preferredTimeRange,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1E4740] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-150 hover:bg-[#173832] sm:w-auto whitespace-nowrap"
                    >
                      Add to Google Calendar
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        downloadIcsFile({
                          title: `Appointment: ${submitted.serviceTitle}`,
                          description: `Booking Reference: ${submitted.referenceCode}\nClinic: ${submitted.clinicName}\nNotes: ${submitted.notes || 'None'}`,
                          location:
                            submitted.modality === 'in-person'
                              ? submitted.clinicAddress
                              : 'Telepsychiatry Video Consultation',
                          dateIso: submitted.preferredDateIso,
                          timeRange: submitted.preferredTimeRange,
                        })
                      }
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#1E4740] px-5 py-2.5 text-[13.5px] font-medium text-[#1E4740] transition-colors duration-150 hover:bg-[#1E4740] hover:text-white sm:w-auto whitespace-nowrap"
                    >
                      Download .ics
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadReceiptPdf(submitted)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#1E4740] px-5 py-2.5 text-[13.5px] font-medium text-[#1E4740] transition-colors duration-150 hover:bg-[#1E4740] hover:text-white sm:w-auto whitespace-nowrap"
                    >
                      Download Receipt (PDF)
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] w-full items-center justify-center px-3 py-2 text-[13.5px] font-medium text-[#53605B] transition-colors hover:text-[#171C1A] sm:w-auto whitespace-nowrap"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : submitFailed ? (
                <div role="alert" className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <AlertCircle
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#B42318]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#B42318]">
                        Booking Unsuccessful
                      </p>
                      <h3 className="font-display mt-1 text-[26px] font-medium text-[#171C1A]">
                        We couldn&apos;t complete your appointment.
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-[#53605B]">
                        Something went wrong while confirming your booking. Please try again or reach out to us directly on WhatsApp and we&apos;ll schedule your visit right away.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 pt-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitFailed(false)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#1E4740] px-5 py-2.5 text-[13.5px] font-medium text-[#1E4740] transition-colors duration-150 hover:bg-[#1E4740] hover:text-white sm:w-auto whitespace-nowrap"
                    >
                      Try Again
                    </button>
                    <a
                      href={`https://wa.me/${PRACTICE_INFO.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hello, I tried booking an appointment for ${activeClinic.name} on ${preferredDate} and would like assistance.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1E4740] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-150 hover:bg-[#173832] sm:w-auto whitespace-nowrap"
                    >
                      Contact us on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  {/* Step 1: Clinic Location Selection */}
                  <div>
                    <span className="block text-[13px] font-medium text-[#171C1A]">
                      1. Choose Clinic Location
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {CLINIC_LOCATIONS.map((clinic) => {
                        const isSelected = clinic.id === activeClinic.id;
                        return (
                          <button
                            key={clinic.id}
                            type="button"
                            onClick={() => onSelectClinic(clinic.id)}
                            aria-pressed={isSelected}
                            className={`flex min-h-[78px] flex-col items-start justify-between rounded-sm border px-4 py-3 text-left transition-colors duration-150 ${
                              isSelected
                                ? 'border-[#1E4740] bg-[#FFFFFF] text-[#171C1A]'
                                : 'border-[#E2E7E4] bg-transparent text-[#53605B] hover:border-[#B9C7C1] hover:bg-[#FFFFFF]/60'
                            }`}
                          >
                            <span className="text-[14px] font-semibold text-[#171C1A]">
                              {clinic.shortName}
                            </span>
                            <span className="mt-1 text-[12px] text-[#1E4740] font-medium tabular-nums">
                              {clinic.openDaysLabel}
                            </span>
                            <span className="text-[11.5px] text-[#6E7B76] tabular-nums">
                              {clinic.openingHoursLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Visit Format & Service Focus */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <span className="block text-[13px] font-medium text-[#171C1A]">
                        2. Visit Modality
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setModality('in-person')}
                          className={`min-h-[44px] rounded-sm border px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                            modality === 'in-person'
                              ? 'border-[#1E4740] bg-[#FFFFFF] text-[#171C1A]'
                              : 'border-[#E2E7E4] bg-transparent text-[#53605B] hover:border-[#B9C7C1]'
                          }`}
                        >
                          In-Person
                        </button>
                        <button
                          type="button"
                          onClick={() => setModality('telehealth')}
                          className={`min-h-[44px] rounded-sm border px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                            modality === 'telehealth'
                              ? 'border-[#1E4740] bg-[#FFFFFF] text-[#171C1A]'
                              : 'border-[#E2E7E4] bg-transparent text-[#53605B] hover:border-[#B9C7C1]'
                          }`}
                        >
                          Telepsychiatry
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-[13px] font-medium text-[#171C1A]"
                      >
                        3. Service or Treatment
                      </label>
                      <select
                        id="contact-service"
                        value={selectedServiceId}
                        onChange={(e) => onServiceChange(e.target.value)}
                        className="mt-2 block min-h-[44px] w-full truncate rounded-sm border border-[#D4DCD8] bg-[#FFFFFF] px-3.5 py-2 pr-8 text-[14px] text-[#171C1A] focus:border-[#1E4740]"
                      >
                        {CLINICAL_SERVICES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title} ({service.duration})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Step 3: Clinic-Specific Open Dates & Opening Time Slots */}
                  <div className="grid grid-cols-1 gap-6 border-t border-[#E2E7E4] pt-6 md:grid-cols-12">
                    <div className="md:col-span-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <label
                          htmlFor="clinic-date-input"
                          className="flex items-center gap-1.5 text-[13px] font-medium text-[#171C1A]"
                        >
                          <Calendar
                            className="h-3.5 w-3.5 text-[#1E4740]"
                            aria-hidden="true"
                          />
                          <span>
                            Available Dates · {activeClinic.shortName}
                          </span>
                        </label>
                        <span className="text-[12px] text-[#6E7B76]">
                          Open {activeClinic.openDaysLabel}
                        </span>
                      </div>

                      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {availableDates.map((dateObj) => {
                          const isSelected = preferredDate === dateObj.value;
                          return (
                            <button
                              key={dateObj.value}
                              type="button"
                              onClick={() => {
                                setPreferredDate(dateObj.value);
                                setErrors((prev) => ({
                                  ...prev,
                                  preferredDate: undefined,
                                }));
                              }}
                              className={`flex min-h-[54px] flex-col items-center justify-center rounded-sm border px-2 py-2 text-center transition-colors duration-150 ${
                                isSelected
                                  ? 'border-[#1E4740] bg-[#1E4740] text-white'
                                  : 'border-[#E2E7E4] bg-[#FFFFFF] text-[#171C1A] hover:border-[#1E4740]/50'
                              }`}
                            >
                              <span
                                className={`text-[11px] ${
                                  isSelected ? 'text-white/80' : 'text-[#6E7B76]'
                                }`}
                              >
                                {dateObj.dayShort}
                              </span>
                              <span className="mt-0.5 text-[12.5px] font-medium tabular-nums">
                                {dateObj.dateLabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-3">
                        <input
                          id="clinic-date-input"
                          type="date"
                          min={todayIso}
                          value={preferredDate}
                          onChange={(e) => handleCustomDateChange(e.target.value)}
                          aria-invalid={Boolean(errors.preferredDate)}
                          className={`block min-h-[42px] w-full rounded-sm border bg-[#FFFFFF] px-3 py-1.5 text-[13.5px] text-[#171C1A] tabular-nums ${
                            errors.preferredDate
                              ? 'border-[#9E2A2B]'
                              : 'border-[#D4DCD8]'
                          }`}
                        />
                        {errors.preferredDate && (
                          <p className="mt-1.5 flex items-start gap-1.5 text-[12.5px] text-[#9E2A2B]">
                            <AlertCircle
                              className="mt-0.5 h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.preferredDate}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#171C1A]">
                          <Clock
                            className="h-3.5 w-3.5 text-[#1E4740]"
                            aria-hidden="true"
                          />
                          <span>Opening Hours</span>
                        </span>
                        <span className="text-[12px] text-[#6E7B76] tabular-nums">
                          {activeClinic.openingHoursLabel}
                        </span>
                      </div>

                      <div className="mt-2.5 space-y-2">
                        {activeClinic.timeSlots.map((slot) => {
                          const isSelected = selectedSlotId === slot.id;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setSelectedSlotId(slot.id)}
                              className={`flex min-h-[42px] w-full items-center justify-between rounded-sm border px-3.5 py-2 text-left text-[13px] transition-colors duration-150 ${
                                isSelected
                                  ? 'border-[#1E4740] bg-[#FFFFFF] font-medium text-[#171C1A]'
                                  : 'border-[#E2E7E4] bg-transparent text-[#53605B] hover:border-[#B9C7C1]'
                              }`}
                            >
                              <span>{slot.label}</span>
                              <span className="text-[12px] text-[#6E7B76] tabular-nums">
                                {slot.range}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Patient Details */}
                  <div className="grid grid-cols-1 gap-4 border-t border-[#E2E7E4] pt-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-full-name"
                        className="block text-[13px] font-medium text-[#171C1A]"
                      >
                        Full Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-full-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder="e.g., Rohan Kulkarni"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2 text-[14px] text-[#171C1A] placeholder:text-[#8F9C97] ${
                          errors.fullName ? 'border-[#9E2A2B]' : 'border-[#D4DCD8]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#9E2A2B]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-medium text-[#171C1A]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2 text-[14px] text-[#171C1A] placeholder:text-[#8F9C97] ${
                          errors.email ? 'border-[#9E2A2B]' : 'border-[#D4DCD8]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#9E2A2B]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[13px] font-medium text-[#171C1A]"
                      >
                        Telephone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="+91 98450 00000"
                        aria-invalid={Boolean(errors.phone)}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2 text-[14px] text-[#171C1A] placeholder:text-[#8F9C97] tabular-nums ${
                          errors.phone ? 'border-[#9E2A2B]' : 'border-[#D4DCD8]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#9E2A2B]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-notes"
                        className="block text-[13px] font-medium text-[#171C1A]"
                      >
                        Optional Scheduling Note
                      </label>
                      <textarea
                        id="contact-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share preferred callback times or general scheduling questions (please avoid including confidential medical records)."
                        className="mt-1.5 block w-full rounded-sm border border-[#D4DCD8] bg-[#FFFFFF] px-3.5 py-2 text-[14px] leading-relaxed text-[#171C1A] placeholder:text-[#8F9C97]"
                      />
                    </div>
                  </div>

                  {slotTakenError && (
                    <div
                      role="alert"
                      className="w-full rounded-sm border border-[#F2B8B5] bg-[#FEF3F2] px-4 py-3 text-[13.5px] text-[#B42318]"
                    >
                      {slotTakenError}
                    </div>
                  )}

                  {isSubmitting && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="w-full rounded-sm border border-[#E2E7E4] bg-[#FFFFFF] p-4 text-[13px] text-[#1E4740]"
                    >
                      <div className="flex items-center justify-between gap-2 font-medium">
                        <span>
                          {submitProgress < 35
                            ? 'Checking slot availability…'
                            : submitProgress < 68
                              ? 'Reserving your appointment slot…'
                              : submitProgress < 100
                                ? 'Sending confirmation email & syncing calendar…'
                                : 'Appointment confirmed!'}
                        </span>
                        <span className="shrink-0 tabular-nums text-[12px] text-[#53605B]">
                          {Math.round(submitProgress)}%
                        </span>
                      </div>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E2E7E4]">
                        <div
                          className="h-full rounded-full bg-[#1E4740] transition-[width] duration-100 ease-linear"
                          style={{ width: `${submitProgress}%` }}
                        />
                      </div>
                      <ul className="mt-3 grid grid-cols-1 gap-2 text-[12.5px] sm:grid-cols-3">
                        <li
                          className={`flex items-center gap-1.5 ${
                            submitProgress >= 35
                              ? 'font-medium text-[#1E4740]'
                              : 'font-medium text-[#171C1A]'
                          }`}
                        >
                          {submitProgress >= 35 ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#1E4740]" aria-hidden="true" />
                          ) : (
                            <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#1E4740]" aria-hidden="true" />
                          )}
                          <span>Slot check</span>
                        </li>
                        <li
                          className={`flex items-center gap-1.5 ${
                            submitProgress >= 68
                              ? 'font-medium text-[#1E4740]'
                              : submitProgress >= 35
                                ? 'font-medium text-[#171C1A]'
                                : 'text-[#6E7B76]'
                          }`}
                        >
                          {submitProgress >= 68 ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#1E4740]" aria-hidden="true" />
                          ) : submitProgress >= 35 ? (
                            <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#1E4740]" aria-hidden="true" />
                          ) : (
                            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9C7C1]" aria-hidden="true" />
                          )}
                          <span>Booking saved</span>
                        </li>
                        <li
                          className={`flex items-center gap-1.5 ${
                            submitProgress >= 100
                              ? 'font-medium text-[#1E4740]'
                              : submitProgress >= 68
                                ? 'font-medium text-[#171C1A]'
                                : 'text-[#6E7B76]'
                          }`}
                        >
                          {submitProgress >= 100 ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#1E4740]" aria-hidden="true" />
                          ) : submitProgress >= 68 ? (
                            <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#1E4740]" aria-hidden="true" />
                          ) : (
                            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9C7C1]" aria-hidden="true" />
                          )}
                          <span>Email &amp; calendar</span>
                        </li>
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E2E7E4] pt-6 sm:flex-row sm:items-center">
                    <p className="text-[12.5px] text-[#6E7B76]">
                      Booking for{' '}
                      <span className="font-medium text-[#171C1A]">
                        {activeClinic.name}
                      </span>{' '}
                      ({activeClinic.scheduleSummary}).
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1E4740] px-7 py-2.5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#163630] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto whitespace-nowrap shrink-0"
                    >
                      {isSubmitting ? 'Confirming Appointment…' : 'Submit Appointment Request'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
