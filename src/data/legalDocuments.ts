import { PRACTICE_INFO } from './practiceData';

export type LegalRoutePath =
  | '/terms-and-conditions'
  | '/terms-of-service'
  | '/policy';

export interface LegalDocument {
  id: 'terms-conditions' | 'terms-of-service' | 'policy';
  path: LegalRoutePath;
  linkLabel: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: 'terms-conditions',
    path: '/terms-and-conditions',
    linkLabel: 'Terms and Conditions',
    title: 'Terms and Conditions',
    subtitle:
      'General terms governing use of this website, appointment requests, and non-emergency scope of outpatient care.',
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
        body: 'These Terms and Conditions are governed by the laws of India, with exclusive jurisdiction vested in the courts of Kolkata, West Bengal.',
      },
    ],
  },
  {
    id: 'terms-of-service',
    path: '/terms-of-service',
    linkLabel: 'Terms of Service',
    title: 'Terms of Service',
    subtitle:
      'Clinical consultation guidelines for in-person clinic visits across West Bengal and telepsychiatry sessions across India.',
    updatedAt: 'Effective December 2026',
    sections: [
      {
        heading: '1. Clinical & Telepsychiatry Standards',
        body: 'In-person consultations across our Salt Lake, Park Street, and Ballygunge clinics in West Bengal and online telepsychiatry consultations across India are conducted in accordance with National Medical Commission (NMC) regulations and the Telemedicine Practice Guidelines of India.',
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
    path: '/policy',
    linkLabel: 'Policy',
    title: 'Privacy & Clinic Policy',
    subtitle:
      'How patient privacy, scheduling information, and clinical confidentiality are safeguarded under Indian standards.',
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

export function getLegalDocumentByPath(pathname: string): LegalDocument | null {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (normalized === '/terms') {
    return LEGAL_DOCUMENTS[0];
  }
  return LEGAL_DOCUMENTS.find((doc) => doc.path === normalized) ?? null;
}
