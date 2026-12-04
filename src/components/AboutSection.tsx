import {
  CREDENTIALS_LEDGER,
  PRACTICE_IMAGES,
} from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E2E7E4] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Section title & consultation space photography */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#1E4740]">
              About Dr. Lindholm
            </p>
            <h2
              id="about-heading"
              className="font-display mt-3 text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#171C1A]"
            >
              Care built on listening closely before prescribing.
            </h2>

            <figure className="mt-10">
              <ResilientImage
                src={PRACTICE_IMAGES.consultationRoom}
                alt="Quiet sunlit consultation office on Commonwealth Avenue with two oatmeal linen chairs and pale oak table"
                fallbackTitle="Consultation Room"
                fallbackSubtitle="284 Commonwealth Avenue, Boston"
                className="aspect-[4/3] w-full rounded-sm border border-[#E2E7E4]"
              />
              <figcaption className="mt-3 text-[12px] text-[#6E7B76]">
                A private, unhurried room designed for quiet clinical conversation.
              </figcaption>
            </figure>
          </div>

          {/* Right column: Narrative biography + structured credentials ledger */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-[15.5px] leading-[1.75] text-[#3F4B46]">
              <p>
                Psychiatric symptoms rarely exist in isolation from a person’s
                history, physical health, work life, or relationships. My practice
                was founded on a straightforward clinical conviction: meaningful
                recovery begins with unhurried diagnostic rigor and a therapeutic
                partnership built on candor and continuity.
              </p>
              <p>
                After earning my medical degree at Harvard Medical School and
                completing residency training at Massachusetts General Hospital and
                McLean Hospital, I pursued advanced fellowship training in
                psychodynamic psychotherapy. For more than a decade, I have cared
                for adults navigating anxiety, mood disorders, attentional
                challenges, career burnout, and perinatal transitions.
              </p>
              <p>
                Because I maintain a deliberately small private panel, every patient
                works directly with me for both psychotherapy and medication
                management when indicated—eliminating fragmented care between
                multiple clinicians.
              </p>
            </div>

            {/* Structured medical credentials ledger */}
            <div className="mt-12 border-t border-[#E2E7E4]">
              <h3 className="sr-only">Education and Clinical Credentials</h3>
              <dl className="divide-y divide-[#E2E7E4]">
                {CREDENTIALS_LEDGER.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-[13px] font-medium text-[#6E7B76] sm:col-span-4">
                      {item.label}
                    </dt>
                    <dd className="sm:col-span-8">
                      <span className="block text-[14.5px] font-medium text-[#171C1A]">
                        {item.value}
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-relaxed text-[#53605B]">
                        {item.detail}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
