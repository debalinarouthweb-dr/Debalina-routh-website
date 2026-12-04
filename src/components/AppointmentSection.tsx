import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { CLINICAL_SERVICES, PRACTICE_INFO } from '../data/practiceData';

interface AppointmentSectionProps {
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
}

type VisitModality = 'in-person' | 'telehealth';
type TimeWindow = 'morning' | 'midday' | 'afternoon';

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
  serviceTitle: string;
  preferredDateLabel: string;
  timeWindowLabel: string;
  notes: string;
}

const TIME_WINDOWS: { id: TimeWindow; label: string; range: string }[] = [
  { id: 'morning', label: 'Morning', range: '08:30 – 11:30' },
  { id: 'midday', label: 'Midday', range: '12:00 – 14:30' },
  { id: 'afternoon', label: 'Late Afternoon', range: '15:00 – 17:30' },
];

function getUpcomingWeekdays(count: number): { value: string; label: string; dayShort: string }[] {
  const result: { value: string; label: string; dayShort: string }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (result.length < count) {
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, '0');
      const date = String(cursor.getDate()).padStart(2, '0');
      result.push({
        value: `${year}-${month}-${date}`,
        dayShort: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        label: cursor.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return result;
}

export function AppointmentSection({
  selectedServiceId,
  onServiceChange,
}: AppointmentSectionProps) {
  const upcomingDays = useMemo(() => getUpcomingWeekdays(5), []);

  const [modality, setModality] = useState<VisitModality>('in-person');
  const [preferredDate, setPreferredDate] = useState<string>(
    upcomingDays[0]?.value ?? ''
  );
  const [timeWindow, setTimeWindow] = useState<TimeWindow>('morning');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedRequest | null>(null);

  useEffect(() => {
    if (submitted) {
      // Allow immediate updates if the user clicked a different service card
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
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a 10-digit telephone number.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred consultation date.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const matchedService =
      CLINICAL_SERVICES.find((s) => s.id === selectedServiceId) ??
      CLINICAL_SERVICES[0];
    const matchedWindow =
      TIME_WINDOWS.find((w) => w.id === timeWindow) ?? TIME_WINDOWS[0];

    const parsedDate = new Date(`${preferredDate}T12:00:00`);
    const preferredDateLabel = Number.isNaN(parsedDate.getTime())
      ? preferredDate
      : parsedDate.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });

    const referenceCode = `CL-${Math.floor(100000 + Math.random() * 900000)}`;

    setSubmitted({
      referenceCode,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      modality,
      serviceTitle: matchedService.title,
      preferredDateLabel,
      timeWindowLabel: `${matchedWindow.label} (${matchedWindow.range})`,
      notes: notes.trim(),
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
  };

  return (
    <section
      id="appointments"
      aria-labelledby="appointments-heading"
      className="bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Guidance, confidentiality, and crisis disclaimer */}
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[#1E4740]">
              Appointments
            </p>
            <h2
              id="appointments-heading"
              className="font-display mt-3 text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A]"
            >
              Request an initial consultation.
            </h2>

            <p className="mt-4 text-[15px] leading-[1.7] text-[#53605B]">
              Select your preferred consultation format, service focus, and timing.
              Dr. Lindholm’s office responds to all inquiries within one business
              day to confirm your appointment.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E2E7E4] pt-6 text-[13.5px] leading-relaxed text-[#53605B]">
              <div>
                <h3 className="font-medium text-[#171C1A]">
                  Current Availability
                </h3>
                <p className="mt-1">
                  New adult evaluations are currently available on weekday mornings
                  and afternoons, both in-person in Back Bay and via secure video.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-[#171C1A]">
                  Privacy Notice
                </h3>
                <p className="mt-1">
                  To protect your privacy, please share only scheduling preferences
                  here and reserve sensitive medical history for your confidential
                  consultation.
                </p>
              </div>

              <div className="rounded-sm border border-[#E2E7E4] bg-[#F9FAF9] p-4">
                <h3 className="text-[13px] font-semibold text-[#171C1A]">
                  Urgent or Emergency Care
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#53605B]">
                  This form is not monitored for urgent clinical emergencies. If you
                  are in crisis, please call or text{' '}
                  <span className="font-semibold text-[#171C1A] tabular-nums">
                    988
                  </span>{' '}
                  or dial{' '}
                  <span className="font-semibold text-[#171C1A] tabular-nums">
                    911
                  </span>{' '}
                  immediately.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Interactive booking form or confirmed summary */}
          <div className="lg:col-span-8">
            <div className="rounded-sm border border-[#E2E7E4] bg-[#F9FAF9] p-7 lg:p-10">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#1E4740]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#1E4740] tabular-nums">
                        Inquiry Received · Reference {submitted.referenceCode}
                      </p>
                      <h3 className="font-display mt-1 text-[28px] font-medium text-[#171C1A]">
                        Thank you, {submitted.fullName}.
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-[#53605B]">
                        Your appointment request has been prepared for Dr. Claire
                        Lindholm’s office. Expect a confidential reply at{' '}
                        <span className="font-medium text-[#171C1A]">
                          {submitted.email}
                        </span>{' '}
                        within one business day.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#E2E7E4] border-y border-[#E2E7E4] bg-[#FFFFFF] px-5 text-[14px]">
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Consultation Focus</dt>
                      <dd className="font-medium text-[#171C1A] sm:col-span-2">
                        {submitted.serviceTitle}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Visit Modality</dt>
                      <dd className="font-medium text-[#171C1A] sm:col-span-2">
                        {submitted.modality === 'in-person'
                          ? `In-Person · ${PRACTICE_INFO.addressLine1}`
                          : 'Telehealth · Secure Video (MA & NY)'}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Preferred Date</dt>
                      <dd className="font-medium text-[#171C1A] sm:col-span-2">
                        {submitted.preferredDateLabel}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Preferred Window</dt>
                      <dd className="font-medium text-[#171C1A] tabular-nums sm:col-span-2">
                        {submitted.timeWindowLabel}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                      <dt className="text-[#6E7B76]">Telephone</dt>
                      <dd className="font-medium text-[#171C1A] tabular-nums sm:col-span-2">
                        {submitted.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#1E4740] px-5 py-2.5 text-[13.5px] font-medium text-[#1E4740] transition-colors duration-150 hover:bg-[#1E4740] hover:text-white whitespace-nowrap"
                    >
                      Edit Request Details
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-[13.5px] font-medium text-[#53605B] transition-colors hover:text-[#171C1A] whitespace-nowrap"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  {/* Step 1: Visit Modality */}
                  <div>
                    <label className="block text-[13px] font-medium text-[#171C1A]">
                      Visit Format
                    </label>
                    <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setModality('in-person')}
                        className={`flex min-h-[54px] flex-col items-start justify-center rounded-sm border px-4 py-3 text-left transition-colors duration-150 ${
                          modality === 'in-person'
                            ? 'border-[#1E4740] bg-[#FFFFFF] text-[#171C1A]'
                            : 'border-[#E2E7E4] bg-transparent text-[#53605B] hover:border-[#B9C7C1]'
                        }`}
                      >
                        <span className="text-[14px] font-medium">
                          In-Person Office Visit
                        </span>
                        <span className="text-[12px] text-[#6E7B76]">
                          Back Bay · Commonwealth Ave
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setModality('telehealth')}
                        className={`flex min-h-[54px] flex-col items-start justify-center rounded-sm border px-4 py-3 text-left transition-colors duration-150 ${
                          modality === 'telehealth'
                            ? 'border-[#1E4740] bg-[#FFFFFF] text-[#171C1A]'
                            : 'border-[#E2E7E4] bg-transparent text-[#53605B] hover:border-[#B9C7C1]'
                        }`}
                      >
                        <span className="text-[14px] font-medium">
                          Telehealth Video Consultation
                        </span>
                        <span className="text-[12px] text-[#6E7B76]">
                          HIPAA-compliant · MA &amp; NY residents
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Step 2: Service Focus */}
                  <div>
                    <label
                      htmlFor="appointment-service"
                      className="block text-[13px] font-medium text-[#171C1A]"
                    >
                      Primary Reason for Consultation
                    </label>
                    <select
                      id="appointment-service"
                      value={selectedServiceId}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="mt-2 block min-h-[46px] w-full rounded-sm border border-[#D4DCD8] bg-[#FFFFFF] px-3.5 py-2.5 text-[14.5px] text-[#171C1A] transition-colors focus:border-[#1E4740]"
                    >
                      {CLINICAL_SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title} ({service.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Step 3: Preferred Date & Time Window */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="appointment-date"
                        className="flex items-center gap-1.5 text-[13px] font-medium text-[#171C1A]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#1E4740]" aria-hidden="true" />
                        <span>Preferred Date</span>
                      </label>
                      <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                        {upcomingDays.map((day) => {
                          const isSelected = preferredDate === day.value;
                          return (
                            <button
                              key={day.value}
                              type="button"
                              onClick={() => {
                                setPreferredDate(day.value);
                                setErrors((prev) => ({
                                  ...prev,
                                  preferredDate: undefined,
                                }));
                              }}
                              className={`flex min-h-[54px] flex-col items-center justify-center rounded-sm border px-1 py-2 text-center transition-colors duration-150 ${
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
                                {day.dayShort}
                              </span>
                              <span className="mt-0.5 text-[12px] font-medium tabular-nums">
                                {day.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <input
                        id="appointment-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => {
                          setPreferredDate(e.target.value);
                          setErrors((prev) => ({
                            ...prev,
                            preferredDate: undefined,
                          }));
                        }}
                        className="mt-2.5 block min-h-[42px] w-full rounded-sm border border-[#D4DCD8] bg-[#FFFFFF] px-3 py-2 text-[13.5px] text-[#171C1A] tabular-nums"
                      />
                      {errors.preferredDate && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#9E2A2B]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#171C1A]">
                        <Clock className="h-3.5 w-3.5 text-[#1E4740]" aria-hidden="true" />
                        <span>Preferred Time Window</span>
                      </span>
                      <div className="mt-2.5 space-y-2">
                        {TIME_WINDOWS.map((slot) => {
                          const isSelected = timeWindow === slot.id;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setTimeWindow(slot.id)}
                              className={`flex min-h-[42px] w-full items-center justify-between rounded-sm border px-3.5 py-2 text-left text-[13.5px] transition-colors duration-150 ${
                                isSelected
                                  ? 'border-[#1E4740] bg-[#FFFFFF] font-medium text-[#171C1A]'
                                  : 'border-[#E2E7E4] bg-transparent text-[#53605B] hover:border-[#B9C7C1]'
                              }`}
                            >
                              <span>{slot.label}</span>
                              <span className="text-[12.5px] text-[#6E7B76] tabular-nums">
                                {slot.range}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Patient Contact Fields */}
                  <div className="grid grid-cols-1 gap-5 border-t border-[#E2E7E4] pt-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="patient-name"
                        className="block text-[13px] font-medium text-[#171C1A]"
                      >
                        Full Name
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder="e.g., Hannah Bergstrom"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`mt-2 block min-h-[46px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2.5 text-[14.5px] text-[#171C1A] placeholder:text-[#8F9C97] ${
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
                        htmlFor="patient-email"
                        className="block text-[13px] font-medium text-[#171C1A]"
                      >
                        Email Address
                      </label>
                      <input
                        id="patient-email"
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
                        className={`mt-2 block min-h-[46px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2.5 text-[14.5px] text-[#171C1A] placeholder:text-[#8F9C97] ${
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
                        htmlFor="patient-phone"
                        className="block text-[13px] font-medium text-[#171C1A]"
                      >
                        Telephone
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="(617) 555-0192"
                        aria-invalid={Boolean(errors.phone)}
                        className={`mt-2 block min-h-[46px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2.5 text-[14.5px] text-[#171C1A] placeholder:text-[#8F9C97] tabular-nums ${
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
                        htmlFor="patient-notes"
                        className="block text-[13px] font-medium text-[#171C1A]"
                      >
                        Optional Scheduling Note
                      </label>
                      <textarea
                        id="patient-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share preferred callback times or general scheduling questions (please avoid including confidential medical records)."
                        className="mt-2 block w-full rounded-sm border border-[#D4DCD8] bg-[#FFFFFF] px-3.5 py-2.5 text-[14.5px] leading-relaxed text-[#171C1A] placeholder:text-[#8F9C97]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E2E7E4] pt-6 sm:flex-row sm:items-center">
                    <p className="text-[12.5px] text-[#6E7B76]">
                      No payment is collected when submitting an inquiry.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1E4740] px-7 py-3 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#163630] sm:w-auto whitespace-nowrap shrink-0"
                    >
                      Submit Appointment Request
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
