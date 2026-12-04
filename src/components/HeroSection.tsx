import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  CLINICAL_HIGHLIGHTS,
  CREDENTIALS_LEDGER,
  PRACTICE_IMAGES,
  PRACTICE_INFO,
} from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreServices: () => void;
}

export function HeroSection({
  onBookClick,
  onExploreServices,
}: HeroSectionProps) {
  const [showFullCredentials, setShowFullCredentials] = useState(false);

  return (
    <section
      id="profile"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2E7E4] bg-[#F9FAF9]"
    >
      <div className="mx-auto max-w-[1200px] px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8 lg:pt-14 lg:pb-20">
        {/* Balanced 2-column profile split with elevated CTA placement */}
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Concise doctor profile + prominent CTA */}
          <div className="flex min-w-0 flex-col lg:col-span-7">
            <p className="text-[12.5px] font-medium tracking-[0.02em] text-[#1E4740] sm:text-[13px]">
              {PRACTICE_INFO.specialtyLine}
            </p>

            <h1
              id="hero-heading"
              className="font-display mt-3 max-w-[15ch] text-[clamp(2.15rem,5.2vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#171C1A] sm:mt-3.5"
            >
              Thoughtful psychiatric care grounded in clinical depth.
            </h1>

            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.68] text-[#4A5752] sm:mt-5 sm:text-[15.5px]">
              Dr. Meera Deshmukh, MD (NIMHANS) is a consultant adult psychiatrist
              offering unhurried diagnostic evaluations, psychotherapy, and
              evidence-based medication management across three Bengaluru clinics
              and via telepsychiatry across India.
            </p>

            {/* Primary CTA positioned immediately beneath concise profile copy */}
            <div className="mt-6 flex flex-col items-stretch gap-3.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-md bg-[#1E4740] px-7 py-3 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#163630] sm:w-auto whitespace-nowrap shrink-0"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[44px] items-center justify-center border-b border-[#171C1A]/30 pb-0.5 text-[14px] font-medium text-[#171C1A] transition-colors duration-150 hover:border-[#1E4740] hover:text-[#1E4740] sm:justify-start whitespace-nowrap shrink-0"
              >
                Explore Services
              </button>
            </div>

            {/* Quiet credentials line + expandable full background */}
            <div className="mt-7 flex flex-col items-start justify-between gap-3 border-t border-[#E2E7E4] pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <p className="text-[12.5px] leading-relaxed text-[#53605B] sm:text-[13px]">
                MBBS, MD Psychiatry
                <span className="mx-2 text-[#A5B1AC]" aria-hidden="true">
                  ·
                </span>
                NIMHANS Bengaluru
                <span className="mx-2 text-[#A5B1AC]" aria-hidden="true">
                  ·
                </span>
                NMC &amp; KMC Registered
              </p>

              <button
                type="button"
                onClick={() => setShowFullCredentials((prev) => !prev)}
                aria-expanded={showFullCredentials}
                aria-controls="doctor-credentials-panel"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-medium text-[#1E4740] transition-colors duration-150 hover:text-[#163630] whitespace-nowrap shrink-0"
              >
                <span>
                  {showFullCredentials ? 'Hide Credentials' : 'Full Credentials'}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showFullCredentials ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Right column: Well-proportioned doctor portrait across mobile, tablet & desktop */}
          <div className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:mx-0 lg:max-w-none">
            <figure className="flex flex-col">
              <ResilientImage
                src={PRACTICE_IMAGES.doctorPortrait}
                alt="Portrait of Dr. Meera Deshmukh, MD, seated in her sunlit Bengaluru psychiatric consultation office"
                fallbackTitle="Dr. Meera Deshmukh, MD"
                fallbackSubtitle="Adult & Integrative Psychiatry · Bengaluru"
                loading="eager"
                className="aspect-[4/5] w-full max-h-[420px] rounded-sm border border-[#E2E7E4] sm:max-h-[460px] lg:max-h-[480px]"
                imgClassName="object-top"
              />
              <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-[12px] text-[#6E7B76]">
                <span>Dr. Meera Deshmukh, MD</span>
                <span className="text-right">Bengaluru Private Practice</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Expandable Doctor Credentials & Consultation Sanctuary detail */}
        {showFullCredentials && (
          <div
            id="doctor-credentials-panel"
            className="mt-8 grid grid-cols-1 gap-8 rounded-sm border border-[#E2E7E4] bg-[#FFFFFF] p-5 sm:mt-10 sm:gap-10 sm:p-7 lg:grid-cols-12 lg:gap-12 lg:p-9"
          >
            <div className="min-w-0 lg:col-span-5">
              <p className="text-[12.5px] font-medium text-[#1E4740]">
                Education &amp; Clinical Background
              </p>
              <h2 className="font-display mt-2 text-[24px] font-medium leading-snug text-[#171C1A] sm:text-[28px]">
                Training anchored at NIMHANS and clinical psychotherapy.
              </h2>
              <figure className="mt-5 sm:mt-6">
                <ResilientImage
                  src={PRACTICE_IMAGES.consultationRoom}
                  alt="Quiet sunlit consultation office in Bengaluru with two oatmeal linen chairs"
                  fallbackTitle="Consultation Sanctuary"
                  fallbackSubtitle="Indiranagar, Bengaluru"
                  className="aspect-[4/3] w-full rounded-sm border border-[#E2E7E4]"
                />
              </figure>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <dl className="divide-y divide-[#E2E7E4] border-y border-[#E2E7E4]">
                {CREDENTIALS_LEDGER.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-[12.5px] font-medium text-[#6E7B76] sm:col-span-4 sm:text-[13px]">
                      {item.label}
                    </dt>
                    <dd className="min-w-0 sm:col-span-8">
                      <span className="block text-[14px] font-medium text-[#171C1A] sm:text-[14.5px]">
                        {item.value}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] leading-relaxed text-[#53605B] sm:text-[13px]">
                        {item.detail}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {/* Full-width 2x2 mobile / 4-column desktop clinical overview strip */}
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-7 border-t border-[#E2E7E4] pt-8 sm:mt-12 sm:gap-8 sm:pt-9 lg:mt-16 lg:grid-cols-4 lg:gap-10">
          {CLINICAL_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="flex min-w-0 flex-col">
              <span className="font-display text-[22px] font-medium leading-tight text-[#171C1A] tabular-nums sm:text-[26px]">
                {item.figure}
              </span>
              <span className="mt-1.5 text-[13.5px] font-medium text-[#171C1A] sm:text-[14px]">
                {item.label}
              </span>
              <span className="mt-1 text-[12.5px] leading-relaxed text-[#53605B] sm:text-[13px]">
                {item.subtext}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
