'use client';

import { ArrowDown } from 'lucide-react';

interface BookingCtaSectionProps {
  onBookAppointment: () => void;
}

export function BookingCtaSection({
  onBookAppointment,
}: BookingCtaSectionProps) {
  return (
    <section
      id="book-cta"
      aria-labelledby="booking-cta-heading"
      className="border-b border-[#163630] bg-[#1E4740] text-[#F9FAF9]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col items-stretch justify-between gap-7 sm:gap-8 lg:flex-row lg:items-center lg:gap-12">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-medium tracking-[0.02em] text-[#C8DBD5] sm:text-[13px]">
              New Patient Consultations
            </p>
            <h2
              id="booking-cta-heading"
              className="font-display mt-2.5 text-[clamp(1.85rem,4vw,3rem)] font-medium leading-[1.12] tracking-[0.005em] text-white sm:mt-3"
            >
              Ready to begin a thoughtful conversation about your care?
            </h2>
            <p className="mt-3.5 max-w-[54ch] text-[14.5px] leading-[1.7] tracking-[0.01em] text-[#DCE8E4] sm:mt-4 sm:text-[15.5px]">
              Initial 60–90 minute evaluations are available in person across our
              Salt Lake, Park Street, and Ballygunge clinics in West Bengal or
              via confidential telepsychiatry across India. Requests are
              answered within one working day.
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:items-start lg:items-end shrink-0">
            <button
              type="button"
              onClick={onBookAppointment}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-white px-7 py-3 text-[14px] font-semibold text-[#171C1A] transition-colors duration-150 hover:bg-[#EDF2F0] sm:w-auto whitespace-nowrap shrink-0"
            >
              <span>Book Appointment</span>
              <ArrowDown className="h-4 w-4 text-[#1E4740]" aria-hidden="true" />
            </button>
            <span className="text-[12px] tracking-[0.01em] text-[#C8DBD5] sm:text-[12.5px]">
              In-Person &amp; Telepsychiatry · Confidential clinical care
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
