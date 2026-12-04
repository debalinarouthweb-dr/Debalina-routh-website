import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { NAV_SECTIONS, PRACTICE_INFO } from '../data/practiceData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

type LegalDocId = 'terms-conditions' | 'terms-of-service' | 'policy';

interface LegalDocument {
  id: LegalDocId;
  linkLabel: string;
  title: string;
  updatedAt: string;
  sections: { heading: string; body: string }[];
}

const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: 'terms-conditions',
    linkLabel: 'Terms and Conditions',
    title: 'Terms and Conditions',
    updatedAt: 'Effective December 2026',
    sections: [
      {
        heading: '1. Informational Use Only',
        body: 'The content published on this website—including clinical service descriptions, clinic schedules, and patient reflections—is provided solely for general educational and appointment-scheduling purposes. Nothing on this website constitutes a psychiatric diagnosis, medical prescription, or doctor–patient relationship prior to a confirmed consultation.',
      },
      {
        heading: '2. Appointments, Rescheduling & Cancellations',
        body: 'Appointment requests submitted through this website are confirmed by clinic staff within one working day. Because consultation slots (60–90 minutes for initial evaluations and 30–50 minutes for follow-ups) are reserved exclusively for each patient, we kindly ask for at least 24 hours’ notice to reschedule or cancel.',
      },
      {
        heading: '3. Non-Emergency Scope',
        body: 'This private outpatient practice does not provide 24-hour emergency or crisis-stabilization services. In a psychiatric or medical emergency in India, please call 14416 (Tele-MANAS), 112 (National Emergency), or 108 (Ambulance), or visit the nearest hospital emergency department.',
      },
      {
        heading: '4. Jurisdiction',
        body: 'These Terms and Conditions are governed by the laws of India, with exclusive jurisdiction vested in the courts of Bengaluru, Karnataka.',
      },
    ],
  },
  {
    id: 'terms-of-service',
    linkLabel: 'Terms of Service',
    title: 'Terms of Service',
    updatedAt: 'Effective December 2026',
    sections: [
      {
        heading: '1. Clinical & Telepsychiatry Standards',
        body: 'In-person consultations across our Indiranagar, Koramangala, and Jayanagar clinics and online telepsychiatry consultations across India are conducted in accordance with National Medical Commission (NMC) regulations and the Telemedicine Practice Guidelines of India.',
      },
      {
        heading: '2. Prescriptions & Controlled Medications',
        body: 'Medication recommendations are made strictly at the treating psychiatrist’s clinical discretion following an appropriate assessment. Certain scheduled psychiatric medications require an in-person clinical evaluation under Indian telemedicine regulations and cannot be prescribed solely via a first-time video visit.',
      },
      {
        heading: '3. Patient Responsibilities',
        body: 'Patients agree to provide accurate contact details, relevant medical history, and current medication lists during clinical sessions, and to attend video consultations from a private, quiet location within India.',
      },
      {
        heading: '4. Third-Party Services',
        body: 'Interactive clinic location maps integrate Google Maps and are governed by the Google Maps End User Additional Terms of Service. WhatsApp messaging links connect to an external messaging platform and should be used for scheduling logistics only, not clinical emergencies.',
      },
    ],
  },
  {
    id: 'policy',
    linkLabel: 'Policy',
    title: 'Privacy & Clinic Policy',
    updatedAt: 'Effective December 2026',
    sections: [
      {
        heading: '1. Medical Confidentiality & Data Protection',
        body: 'Patient privacy is foundational to psychiatric care. Personal contact details shared through the appointment inquiry form are used strictly to coordinate consultations and are handled in alignment with the Digital Personal Data Protection Act, 2023 (India) and medical confidentiality standards.',
      },
      {
        heading: '2. Minimizing Sensitive Data Online',
        body: 'To safeguard your privacy, please enter only scheduling details (name, phone, email, preferred clinic, and timing) in website forms or WhatsApp messages. Detailed psychiatric history and clinical records are discussed exclusively during your confidential consultation.',
      },
      {
        heading: '3. Clinical Records & Disclosure',
        body: 'Clinical notes are never shared with employers, family members, or insurers without your explicit written consent, except where strictly required by Indian law to prevent imminent serious harm to self or others.',
      },
      {
        heading: '4. Contact Regarding Privacy',
        body: `For questions regarding clinic policies, data correction, or record requests, please contact our clinic administration at ${PRACTICE_INFO.email} or ${PRACTICE_INFO.phone}.`,
      },
    ],
  },
];

export function Footer({ onNavigate }: FooterProps) {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocument | null>(
    null
  );

  useEffect(() => {
    if (!activeLegalDoc) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLegalDoc(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeLegalDoc]);

  return (
    <>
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
              <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] text-[#53605B] tabular-nums">
                <a
                  href={`tel:${PRACTICE_INFO.phone.replace(/[^+\d]/g, '')}`}
                  className="transition-colors hover:text-[#1E4740]"
                >
                  {PRACTICE_INFO.phone}
                </a>
                <span className="text-[#B8C2BE]" aria-hidden="true">
                  ·
                </span>
                <a
                  href={`mailto:${PRACTICE_INFO.email}`}
                  className="transition-colors hover:text-[#1E4740]"
                >
                  {PRACTICE_INFO.email}
                </a>
              </p>
            </div>

            {/* Quick Links (mirrored site navigation) */}
            <div className="md:col-span-3 lg:col-span-2">
              <h2 className="text-[12.5px] font-medium text-[#6E7B76]">
                Quick Links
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
                      className="inline-flex min-h-[32px] items-center text-[#3F4B46] transition-colors hover:text-[#1E4740]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Documents */}
            <div className="md:col-span-3 lg:col-span-2">
              <h2 className="text-[12.5px] font-medium text-[#6E7B76]">
                Legal
              </h2>
              <ul className="mt-3 space-y-2 text-[13.5px]">
                {LEGAL_DOCUMENTS.map((doc) => (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() => setActiveLegalDoc(doc)}
                      className="inline-flex min-h-[32px] items-center text-left text-[#3F4B46] transition-colors hover:text-[#1E4740]"
                    >
                      {doc.linkLabel}
                    </button>
                  </li>
                ))}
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
                  className="font-semibold text-[#171C1A] underline underline-offset-2 hover:text-[#1E4740] tabular-nums"
                >
                  14416
                </a>{' '}
                or{' '}
                <a
                  href="tel:18008914416"
                  className="font-semibold text-[#171C1A] underline underline-offset-2 hover:text-[#1E4740] tabular-nums"
                >
                  1800-891-4416
                </a>{' '}
                (Tele-MANAS 24×7 National Helpline). For medical or crisis
                emergencies, dial{' '}
                <a
                  href="tel:112"
                  className="font-semibold text-[#171C1A] underline underline-offset-2 hover:text-[#1E4740] tabular-nums"
                >
                  112
                </a>{' '}
                (National Emergency) or{' '}
                <a
                  href="tel:108"
                  className="font-semibold text-[#171C1A] underline underline-offset-2 hover:text-[#1E4740] tabular-nums"
                >
                  108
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
            <p>
              NMC &amp; Karnataka Medical Council Registered · Adult Psychiatry,
              India
            </p>
          </div>
        </div>
      </footer>

      {/* Accessible Legal Document Modal */}
      {activeLegalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setActiveLegalDoc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171C1A]/50 p-4 backdrop-blur-[2px] sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-sm border border-[#E2E7E4] bg-[#FFFFFF] shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E7E4] px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <p className="text-[12px] font-medium text-[#1E4740]">
                  {PRACTICE_INFO.doctorName} · {activeLegalDoc.updatedAt}
                </p>
                <h3
                  id="legal-modal-title"
                  className="font-display mt-1 text-[26px] font-medium leading-tight text-[#171C1A]"
                >
                  {activeLegalDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveLegalDoc(null)}
                aria-label="Close legal document"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#53605B] transition-colors hover:bg-[#F2F4F2] hover:text-[#171C1A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {activeLegalDoc.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-[14.5px] font-semibold text-[#171C1A]">
                    {section.heading}
                  </h4>
                  <p className="mt-1.5 text-[14px] leading-[1.7] text-[#53605B]">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[#E2E7E4] bg-[#F9FAF9] px-5 py-3.5 sm:px-7">
              <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
                {LEGAL_DOCUMENTS.filter((d) => d.id !== activeLegalDoc.id).map(
                  (otherDoc) => (
                    <button
                      key={otherDoc.id}
                      type="button"
                      onClick={() => setActiveLegalDoc(otherDoc)}
                      className="font-medium text-[#53605B] underline underline-offset-2 transition-colors hover:text-[#1E4740]"
                    >
                      {otherDoc.linkLabel}
                    </button>
                  )
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveLegalDoc(null)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#1E4740] px-5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#163630] whitespace-nowrap shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
