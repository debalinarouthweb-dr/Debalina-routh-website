import { NAV_SECTIONS, PRACTICE_INFO } from '../data/practiceData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E2E7E4] bg-[#F2F4F2]">
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & practice summary */}
          <div className="md:col-span-5">
            <p className="font-display text-[22px] font-medium text-[#171C1A]">
              {PRACTICE_INFO.doctorName}
            </p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#53605B]">
              {PRACTICE_INFO.shortTitle}
              <br />
              {PRACTICE_INFO.addressLine1}, {PRACTICE_INFO.addressLine2}
            </p>
            <p className="mt-3 text-[13.5px] text-[#53605B] tabular-nums">
              {PRACTICE_INFO.phone}
              <span className="mx-2 text-[#B8C2BE]" aria-hidden="true">
                ·
              </span>
              {PRACTICE_INFO.email}
            </p>
          </div>

          {/* Mirrored navigation */}
          <div className="md:col-span-3">
            <h2 className="text-[12.5px] font-medium text-[#6E7B76]">
              Practice Sections
            </h2>
            <ul className="mt-3 space-y-2 text-[13.5px]">
              {NAV_SECTIONS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#3F4B46] transition-colors hover:text-[#1E4740]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Crisis & Terms notices */}
          <div className="md:col-span-4">
            <h2 className="text-[12.5px] font-medium text-[#6E7B76]">
              Clinical &amp; Privacy Notices
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-[#53605B]">
              For immediate psychiatric emergencies, call or text{' '}
              <span className="font-semibold text-[#171C1A] tabular-nums">
                988
              </span>{' '}
              (Suicide &amp; Crisis Lifeline) or dial{' '}
              <span className="font-semibold text-[#171C1A] tabular-nums">
                911
              </span>
              .
            </p>
            <p className="mt-3 text-[12px] leading-relaxed text-[#6E7B76]">
              Interactive office location features integrate Google Maps and are
              subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#171C1A]"
              >
                Google Maps End User Terms
              </a>{' '}
              and{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#171C1A]"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#DCE2DF] pt-6 text-[12.5px] text-[#6E7B76] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PRACTICE_INFO.doctorName}. All rights
            reserved.
          </p>
          <p>Licensed in Massachusetts &amp; New York · Adult Psychiatry</p>
        </div>
      </div>
    </footer>
  );
}
