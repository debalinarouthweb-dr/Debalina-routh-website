'use client';

import { ArrowLeft } from 'lucide-react';
import {
  LEGAL_DOCUMENTS,
  type LegalDocument,
  type LegalRoutePath,
} from '../data/legalDocuments';
import { PRACTICE_INFO } from '../data/practiceData';

interface LegalPageProps {
  document: LegalDocument;
  onNavigateHome: () => void;
  onOpenLegalPath: (path: LegalRoutePath) => void;
}

export function LegalPage({
  document,
  onNavigateHome,
  onOpenLegalPath,
}: LegalPageProps) {
  return (
    <article className="bg-[#F9FAF9]">
      <div className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        {/* Back link with matching smooth underline hover */}
        <a
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            onNavigateHome();
          }}
          className="group relative inline-flex items-center gap-2 py-1 text-[13.5px] font-medium text-[#53605B] transition-colors duration-300 ease-out hover:text-[#1E4740]"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span className="relative">
            Back to Home
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#1E4740]/80 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
            />
          </span>
        </a>

        {/* Header */}
        <header className="mt-8 border-b border-[#E2E7E4] pb-8 sm:mt-10 sm:pb-10">
          <p className="text-[12.5px] font-medium tracking-[0.02em] text-[#1E4740]">
            {PRACTICE_INFO.doctorName} · {document.updatedAt}
          </p>
          <h1 className="font-display mt-2.5 text-[clamp(2rem,4.8vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#171C1A]">
            {document.title}
          </h1>
          <p className="mt-3.5 max-w-[60ch] text-[15px] leading-[1.7] text-[#53605B]">
            {document.subtitle}
          </p>

          {/* Direct slash-route switcher across all 3 legal documents */}
          <nav
            aria-label="Legal documents"
            className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2"
          >
            {LEGAL_DOCUMENTS.map((doc) => {
              const isCurrent = doc.path === document.path;
              return (
                <a
                  key={doc.id}
                  href={doc.path}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    onOpenLegalPath(doc.path);
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`group relative inline-flex items-center py-1.5 text-[13.5px] transition-colors duration-300 ease-out whitespace-nowrap ${
                    isCurrent
                      ? 'font-semibold text-[#1E4740]'
                      : 'font-medium text-[#53605B] hover:text-[#1E4740]'
                  }`}
                >
                  <span>{doc.linkLabel}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCurrent
                        ? 'scale-x-100 bg-[#1E4740]'
                        : 'scale-x-0 bg-[#1E4740]/75 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        </header>

        {/* Document Clauses */}
        <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
          {document.sections.map((section) => (
            <section
              key={section.heading}
              className="border-b border-[#E2E7E4]/75 pb-7 last:border-b-0 last:pb-0 sm:pb-8"
            >
              <h2 className="font-display text-[22px] font-medium leading-snug text-[#171C1A] sm:text-[25px]">
                {section.heading}
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.8] text-[#4A5752]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {/* Clinic Contact Footer Note inside Document */}
        <div className="mt-10 rounded-sm border border-[#E2E7E4] bg-[#FFFFFF] p-5 sm:mt-12 sm:p-6">
          <p className="text-[13px] font-medium text-[#171C1A]">
            Clinic Administration · West Bengal, India
          </p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#53605B]">
            If you have questions regarding this document, please reach out at{' '}
            <a
              href={`mailto:${PRACTICE_INFO.email}`}
              className="group relative inline-block font-medium text-[#1E4740]"
            >
              <span>{PRACTICE_INFO.email}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#1E4740] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </a>{' '}
            or call{' '}
            <a
              href={`tel:${PRACTICE_INFO.phone.replace(/[^+\d]/g, '')}`}
              className="group relative inline-block font-medium text-[#1E4740] tabular-nums"
            >
              <span>{PRACTICE_INFO.phone}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#1E4740] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
