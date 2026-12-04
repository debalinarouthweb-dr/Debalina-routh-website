import { ArrowRight } from 'lucide-react';
import {
  CLINICAL_HIGHLIGHTS,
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
  return (
    <section id="top" className="border-b border-[#E2E7E4] bg-[#F9FAF9]">
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:px-8 lg:pt-20 lg:pb-24">
        {/* Main asymmetric 2-column split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Proposition & primary CTA */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-[13px] font-medium tracking-[0.02em] text-[#53605B]">
                {PRACTICE_INFO.specialtyLine}
              </p>

              <h1 className="font-display mt-5 max-w-[15ch] text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#171C1A]">
                Thoughtful psychiatric care grounded in clinical depth.
              </h1>

              <p className="mt-7 max-w-[54ch] text-[16px] leading-[1.7] text-[#53605B]">
                Dr. Claire Lindholm offers individualized adult psychiatry,
                psychotherapy, and evidence-based medication management in a calm,
                confidential setting in Boston’s Back Bay and by telehealth across
                Massachusetts and New York.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#1E4740] px-7 py-3 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#163630] whitespace-nowrap shrink-0"
                >
                  <span>Request an Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex min-h-[44px] items-center border-b border-[#171C1A]/30 pb-0.5 text-[14px] font-medium text-[#171C1A] transition-colors duration-150 hover:border-[#1E4740] hover:text-[#1E4740] whitespace-nowrap shrink-0"
                >
                  Explore Clinical Services
                </button>
              </div>
            </div>

            {/* Quiet practice credentials summary */}
            <div className="mt-12 border-t border-[#E2E7E4] pt-6">
              <p className="text-[13px] leading-relaxed text-[#53605B]">
                Harvard Medical School, MD
                <span className="mx-2.5 text-[#A5B1AC]" aria-hidden="true">
                  ·
                </span>
                Mass General / McLean Residency
                <span className="mx-2.5 text-[#A5B1AC]" aria-hidden="true">
                  ·
                </span>
                Accepting new adult patients
              </p>
            </div>
          </div>

          {/* Right column: Dominant focal editorial portrait */}
          <div className="lg:col-span-5">
            <figure className="flex h-full flex-col">
              <ResilientImage
                src={PRACTICE_IMAGES.doctorPortrait}
                alt="Portrait of Dr. Claire Lindholm, MD, seated in her sunlit Back Bay psychiatric consultation office"
                fallbackTitle="Dr. Claire Lindholm, MD"
                fallbackSubtitle="Adult & Integrative Psychiatry"
                loading="eager"
                className="aspect-[3/4] w-full rounded-sm border border-[#E2E7E4] lg:aspect-auto lg:h-full lg:min-h-[490px]"
                imgClassName="object-top"
              />
              <figcaption className="mt-3 flex items-center justify-between text-[12px] text-[#6E7B76]">
                <span>Dr. Claire Lindholm, MD</span>
                <span>Back Bay Consultation Office</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column clinical overview strip below hero split */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#E2E7E4] pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-10">
          {CLINICAL_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-display text-[28px] font-medium leading-tight text-[#171C1A] tabular-nums">
                {item.figure}
              </span>
              <span className="mt-2 text-[14px] font-medium text-[#171C1A]">
                {item.label}
              </span>
              <span className="mt-1 text-[13px] leading-relaxed text-[#53605B]">
                {item.subtext}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
