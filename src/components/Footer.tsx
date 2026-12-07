'use client';

import {
  LEGAL_DOCUMENTS,
  type LegalRoutePath,
} from '../data/legalDocuments';
import { NAV_SECTIONS, PRACTICE_INFO } from '../data/practiceData';

interface FooterProps {
  activeLegalPath?: LegalRoutePath | null;
  onNavigate: (sectionId: string) => void;
  onOpenLegalPath: (path: LegalRoutePath) => void;
  onOpenHistory: () => void;
}

export function Footer({
  activeLegalPath,
  onNavigate,
  onOpenLegalPath,
  onOpenHistory,
}: FooterProps) {
  return (
    <footer className="border-t border-[#E2E7E4] bg-[#F2F4F2]">
      <div className="mx-auto max-w-[1200px] px-4 pt-12 pb-24 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-9 sm:gap-10 md:grid-cols-12">
          {/* Brand & practice summary */}
          <div className="md:col-span-6 lg:col-span-4">
            <p className="font-display text-[22px] font-medium text-[#171C1A]">
              {PRACTICE_INFO.doctorName}
            </p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#53605B]">
              {PRACTICE_INFO.shortTitle}
              <br />
              {PRACTICE_INFO.addressLine1} · {PRACTICE_INFO.addressLine2}
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-[#53605B] tabular-nums">
              <a
                href={`tel:${PRACTICE_INFO.phone.replace(/[^+\d]/g, '')}`}
                className="group relative inline-flex items-center py-0.5 transition-colors duration-300 ease-out hover:text-[#1E4740]"
              >
                <span>{PRACTICE_INFO.phone}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740]/80 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </a>
              <span className="text-[#B8C2BE]" aria-hidden="true">
                ·
              </span>
              <a
                href={`mailto:${PRACTICE_INFO.email}`}
                className="group relative inline-flex items-center py-0.5 transition-colors duration-300 ease-out hover:text-[#1E4740]"
              >
                <span>{PRACTICE_INFO.email}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740]/80 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </a>
            </p>
          </div>

          {/* Quick Links (mirrored site navigation with matching underline hover) */}
          <div className="md:col-span-3 lg:col-span-2">
            <h2 className="text-[12.5px] font-medium text-[#6E7B76]">
              Quick Links
            </h2>
            <ul className="mt-3 space-y-2 text-[13.5px]">
              {NAV_SECTIONS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                        return;
                      }
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="group relative inline-flex min-h-[30px] items-center py-0.5 text-[#3F4B46] transition-colors duration-300 ease-out hover:text-[#1E4740]"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#1E4740]/75 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenHistory}
                  className="group relative inline-flex min-h-[30px] items-center py-0.5 text-[#3F4B46] transition-colors duration-300 ease-out hover:text-[#1E4740]"
                >
                  <span>Booking History</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#1E4740]/75 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Slash Pages with matching underline hover */}
          <div className="md:col-span-3 lg:col-span-2">
            <h2 className="text-[12.5px] font-medium text-[#6E7B76]">Legal</h2>
            <ul className="mt-3 space-y-2 text-[13.5px]">
              {LEGAL_DOCUMENTS.map((doc) => {
                const isActive = activeLegalPath === doc.path;
                return (
                  <li key={doc.id}>
                    <a
                      href={doc.path}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                          return;
                        }
                        e.preventDefault();
                        onOpenLegalPath(doc.path);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group relative inline-flex min-h-[30px] items-center py-0.5 transition-colors duration-300 ease-out ${
                        isActive
                          ? 'font-semibold text-[#1E4740]'
                          : 'text-[#3F4B46] hover:text-[#1E4740]'
                      }`}
                    >
                      <span>{doc.linkLabel}</span>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 bottom-0.5 h-[2px] origin-left rounded-full transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'scale-x-100 bg-[#1E4740]'
                            : 'scale-x-0 bg-[#1E4740]/75 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* India Crisis, Medical Emergency & Maps Notices */}
          <div className="md:col-span-12 lg:col-span-4">
            <h2 className="text-[12.5px] font-medium text-[#6E7B76]">
              Emergency &amp; Mental Health Helplines (India)
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-[#53605B]">
              For immediate mental health support in India, call{' '}
              <a
                href="tel:14416"
                className="group relative inline-block font-semibold text-[#171C1A] transition-colors duration-300 hover:text-[#1E4740] tabular-nums"
              >
                <span>14416</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </a>{' '}
              or{' '}
              <a
                href="tel:18008914416"
                className="group relative inline-block font-semibold text-[#171C1A] transition-colors duration-300 hover:text-[#1E4740] tabular-nums"
              >
                <span>1800-891-4416</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </a>{' '}
              (Tele-MANAS 24×7 National Helpline). For medical or crisis
              emergencies, dial{' '}
              <a
                href="tel:112"
                className="group relative inline-block font-semibold text-[#171C1A] transition-colors duration-300 hover:text-[#1E4740] tabular-nums"
              >
                <span>112</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </a>{' '}
              (National Emergency) or{' '}
              <a
                href="tel:108"
                className="group relative inline-block font-semibold text-[#171C1A] transition-colors duration-300 hover:text-[#1E4740] tabular-nums"
              >
                <span>108</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </a>{' '}
              (Ambulance).
            </p>
            <p className="mt-3 text-[12px] leading-relaxed text-[#6E7B76]">
              Interactive clinic location features integrate Google Maps and are
              subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-block text-[#53605B] transition-colors duration-300 hover:text-[#1E4740]"
              >
                <span>Google Maps End User Terms</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740]/80 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </a>{' '}
              and{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-block text-[#53605B] transition-colors duration-300 hover:text-[#1E4740]"
              >
                <span>Google Privacy Policy</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740]/80 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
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
          <p>
            NMC &amp; West Bengal Medical Council Registered · Adult Psychiatry,
            India
          </p>
        </div>
      </div>
    </footer>
  );
}
