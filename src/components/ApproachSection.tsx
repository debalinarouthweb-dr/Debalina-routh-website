import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  CARE_PROCESS_STEPS,
  PRACTICE_FAQS,
  PRACTICE_IMAGES,
} from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

export function ApproachSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(PRACTICE_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-b border-[#E2E7E4] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-28">
        {/* Visual rest banner + Care Process */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#1E4740]">
              Clinical Approach
            </p>
            <h2
              id="approach-heading"
              className="font-display mt-3 text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A]"
            >
              A deliberate pace from first inquiry to lasting steadiness.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[15.5px] leading-[1.75] text-[#53605B]">
              Modern psychiatric care is too often compressed into brief medication
              checks. Here, appointments are structured to preserve quiet focus,
              diagnostic precision, and direct physician continuity.
            </p>
          </div>
        </div>

        {/* Architectural reception lounge rest image */}
        <figure className="mt-12">
          <ResilientImage
            src={PRACTICE_IMAGES.waitingLounge}
            alt="Quiet travertine and oak private waiting lounge with natural courtyard light"
            fallbackTitle="Private Waiting Lounge"
            fallbackSubtitle="Calm, sound-insulated suite in Back Bay"
            className="aspect-[16/9] max-h-[460px] w-full rounded-sm border border-[#E2E7E4]"
          />
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#6E7B76]">
            <span>Sound-insulated private suite with separate arrival and departure corridors</span>
            <span>Commonwealth Avenue, Boston</span>
          </figcaption>
        </figure>

        {/* Three-step patient care sequence */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#E2E7E4] pt-12 md:grid-cols-3 lg:gap-12">
          {CARE_PROCESS_STEPS.map((step) => (
            <div key={step.number} className="flex flex-col">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-[28px] font-medium text-[#1E4740] tabular-nums">
                  {step.number}
                </span>
                <span className="text-[12.5px] text-[#6E7B76]">
                  {step.duration}
                </span>
              </div>
              <h3 className="mt-4 text-[17px] font-semibold text-[#171C1A]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#53605B]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Fees & Practice Policies + Expandable FAQ */}
        <div className="mt-20 grid grid-cols-1 gap-14 border-t border-[#E2E7E4] pt-16 lg:grid-cols-12 lg:gap-16">
          {/* Transparent session fee table */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#1E4740]">
              Session Structure &amp; Fees
            </p>
            <h3 className="font-display mt-2 text-[28px] font-medium leading-snug text-[#171C1A]">
              Transparent private-practice rates.
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#53605B]">
              Out-of-network care allows full clinical autonomy and strict medical
              privacy. Monthly itemized superbills are issued automatically for
              PPO reimbursement.
            </p>

            <dl className="mt-8 divide-y divide-[#E2E7E4] border-y border-[#E2E7E4]">
              <div className="flex items-baseline justify-between gap-4 py-4">
                <div>
                  <dt className="text-[14px] font-medium text-[#171C1A]">
                    Initial Psychiatric Evaluation
                  </dt>
                  <dd className="text-[12.5px] text-[#6E7B76]">
                    90 minutes · Diagnostic formulation &amp; plan
                  </dd>
                </div>
                <span className="text-[15px] font-semibold text-[#171C1A] tabular-nums">
                  $550
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <div>
                  <dt className="text-[14px] font-medium text-[#171C1A]">
                    Psychotherapy &amp; Medication Session
                  </dt>
                  <dd className="text-[12.5px] text-[#6E7B76]">
                    50 minutes · Integrated care
                  </dd>
                </div>
                <span className="text-[15px] font-semibold text-[#171C1A] tabular-nums">
                  $360
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <div>
                  <dt className="text-[14px] font-medium text-[#171C1A]">
                    Medication Follow-Up Visit
                  </dt>
                  <dd className="text-[12.5px] text-[#6E7B76]">
                    30 minutes · Established patients
                  </dd>
                </div>
                <span className="text-[15px] font-semibold text-[#171C1A] tabular-nums">
                  $240
                </span>
              </div>
            </dl>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#1E4740]">
              Common Questions
            </p>
            <h3 className="font-display mt-2 text-[28px] font-medium leading-snug text-[#171C1A]">
              Practical details before your first visit.
            </h3>

            <div className="mt-7 divide-y divide-[#E2E7E4] border-y border-[#E2E7E4]">
              {PRACTICE_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex min-h-[56px] w-full items-center justify-between gap-6 py-4 text-left transition-colors duration-150 hover:text-[#1E4740]"
                    >
                      <span className="text-[15px] font-medium text-[#171C1A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#53605B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1E4740]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${faq.id}`}
                        className="pb-5 pr-8 text-[14.5px] leading-[1.7] text-[#53605B]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
