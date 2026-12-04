export type ServiceCategory = 'all' | 'diagnostic' | 'therapy' | 'specialized';

export interface ClinicalService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  modality: string;
  summary: string;
  details: string[];
  featured?: boolean;
}

export interface CredentialRow {
  label: string;
  value: string;
  detail: string;
}

export interface CareStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OfficeHourRow {
  days: string;
  hours: string;
  note: string;
}

export const PRACTICE_IMAGES = {
  doctorPortrait: '/src/assets/images/doctor_portrait_hero_1796382636271.jpg',
  consultationRoom: '/src/assets/images/clinic_sanctuary_interior_1796382637081.jpg',
  waitingLounge: '/src/assets/images/calm_waiting_lounge_1796382638180.jpg',
} as const;

export const NAV_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'approach', label: 'Approach' },
  { id: 'location', label: 'Location' },
  { id: 'appointments', label: 'Appointments' },
] as const;

export const PRACTICE_INFO = {
  doctorName: 'Dr. Claire Lindholm, MD',
  shortTitle: 'Board-Certified Adult Psychiatrist',
  specialtyLine: 'Adult & Integrative Psychiatry · Back Bay, Boston',
  addressLine1: '284 Commonwealth Avenue, Suite 4B',
  addressLine2: 'Boston, MA 02115',
  neighborhood: 'Back Bay, between Fairfield & Gloucester Streets',
  phone: '(617) 555-0148',
  email: 'appointments@drclairelindholm.example',
  // Coordinates for Back Bay, Commonwealth Ave, Boston (public neighborhood practice location)
  coordinates: {
    lat: 42.3505,
    lng: -71.0844,
  },
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=284+Commonwealth+Ave+Boston+MA+02115',
};

export const CLINICAL_HIGHLIGHTS = [
  {
    figure: '14 Years',
    label: 'Clinical experience',
    subtext: 'Academic medical centers & private practice',
  },
  {
    figure: '90 Minutes',
    label: 'Initial evaluation',
    subtext: 'Unhurried diagnostic & history assessment',
  },
  {
    figure: 'In-Person & Video',
    label: 'Care modalities',
    subtext: 'Licensed in Massachusetts & New York',
  },
  {
    figure: 'ABPN Certified',
    label: 'Adult Psychiatry',
    subtext: 'Evidence-based medicine & psychotherapy',
  },
] as const;

export const CREDENTIALS_LEDGER: CredentialRow[] = [
  {
    label: 'Medical Degree',
    value: 'Harvard Medical School',
    detail: 'Doctor of Medicine (MD), Honors in Clinical Psychiatry',
  },
  {
    label: 'Residency Training',
    value: 'Massachusetts General Hospital / McLean Hospital',
    detail: 'Adult Psychiatry Residency · Chief Resident in Outpatient Care',
  },
  {
    label: 'Fellowship',
    value: 'Boston Psychoanalytic Society & Institute',
    detail: 'Advanced Fellowship in Psychodynamic Psychotherapy',
  },
  {
    label: 'Board Certification',
    value: 'American Board of Psychiatry and Neurology',
    detail: 'Diplomate in General Adult Psychiatry, Active Standing',
  },
  {
    label: 'Medical Licensure',
    value: 'Massachusetts & New York',
    detail: 'In-person care in Boston · Telehealth across MA & NY',
  },
  {
    label: 'Languages',
    value: 'English & Swedish',
    detail: 'Consultations and ongoing psychotherapy',
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'diagnostic', label: 'Diagnostic & Medication' },
  { id: 'therapy', label: 'Psychotherapy' },
  { id: 'specialized', label: 'Specialized Care' },
];

export const CLINICAL_SERVICES: ClinicalService[] = [
  {
    id: 'comprehensive-evaluation',
    number: '01.',
    title: 'Comprehensive Psychiatric Evaluation',
    category: 'diagnostic',
    categoryLabel: 'Diagnostic & Medication',
    duration: '90 min',
    modality: 'In-person or Telehealth',
    summary:
      'An unhurried, thorough diagnostic assessment reviewing personal history, medical context, sleep, stress patterns, and prior treatment response to establish clinical clarity.',
    details: [
      'Full psychiatric, developmental, and medical history review',
      'Collaborative diagnostic formulation and differential review',
      'Written treatment recommendations covering therapy, lifestyle, and medication options',
    ],
    featured: true,
  },
  {
    id: 'psychopharmacology',
    number: '02.',
    title: 'Precision Medication Management',
    category: 'diagnostic',
    categoryLabel: 'Diagnostic & Medication',
    duration: '30–45 min follow-ups',
    modality: 'In-person or Telehealth',
    summary:
      'Conservative, evidence-based prescribing tailored to your physiology and daily demands—prioritizing minimal effective dosing, side-effect stewardship, and thoughtful deprescribing when appropriate.',
    details: [
      'Targeted pharmacotherapy for anxiety, depression, bipolar spectrum, and OCD',
      'Regular symptom tracking and lab coordination with primary care',
      'Careful tapering protocols and second-opinion medication reviews',
    ],
  },
  {
    id: 'psychotherapy',
    number: '03.',
    title: 'Individual Psychotherapy',
    category: 'therapy',
    categoryLabel: 'Psychotherapy',
    duration: '50 min weekly',
    modality: 'In-person or Telehealth',
    summary:
      'Integrating psychodynamic insight with structured cognitive-behavioral strategies to address persistent relational patterns, emotional overwhelm, perfectionism, and grief.',
    details: [
      'Psychodynamic psychotherapy for enduring self-understanding',
      'Cognitive Behavioral Therapy (CBT) & Acceptance and Commitment Therapy (ACT)',
      'Seamless integration with medication management under one physician',
    ],
    featured: true,
  },
  {
    id: 'anxiety-mood',
    number: '04.',
    title: 'Anxiety, Panic & Mood Disorders',
    category: 'diagnostic',
    categoryLabel: 'Diagnostic & Medication',
    duration: '50 min sessions',
    modality: 'In-person or Telehealth',
    summary:
      'Structured clinical care for generalized anxiety, panic disorder, social anxiety, major depression, and treatment-resistant mood episodes.',
    details: [
      'Exposure-informed cognitive strategies alongside medical support',
      'Sleep architecture and circadian rhythm stabilization',
      'Relapse prevention planning for long-term resilience',
    ],
  },
  {
    id: 'adult-adhd',
    number: '05.',
    title: 'Adult ADHD Assessment & Care',
    category: 'specialized',
    categoryLabel: 'Specialized Care',
    duration: '90 min assessment',
    modality: 'In-person preferred',
    summary:
      'Careful differential evaluation distinguishing attention-deficit disorders from anxiety, burnout, or sleep disruption, followed by practical medical and executive care.',
    details: [
      'Structured diagnostic interview and collateral history review',
      'Individualized stimulant and non-stimulant pharmacotherapy',
      'Coordination with executive functioning coaches when helpful',
    ],
  },
  {
    id: 'womens-reproductive',
    number: '06.',
    title: "Perinatal & Women's Mental Health",
    category: 'specialized',
    categoryLabel: 'Specialized Care',
    duration: '50–60 min',
    modality: 'In-person or Telehealth',
    summary:
      'Specialized reproductive psychiatry supporting emotional wellbeing across preconception planning, pregnancy, postpartum recovery, and perimenopause.',
    details: [
      'Evidence-based medication risk-benefit counseling during pregnancy and lactation',
      'Postpartum anxiety, depression, and identity transition therapy',
      'Direct collaboration with OB/GYN and midwifery care teams',
    ],
  },
];

export const CARE_PROCESS_STEPS: CareStep[] = [
  {
    number: '01.',
    title: 'Brief Introductory Inquiry',
    duration: 'Within 1 business day',
    description:
      'Submit a confidential appointment request below. Our practice reviews clinical fit and shares available times for an initial evaluation.',
  },
  {
    number: '02.',
    title: 'Initial 90-Minute Consultation',
    duration: 'In-person or secure video',
    description:
      'We take the time needed to understand your history, symptoms, and goals without rushing, concluding with a clear shared treatment plan.',
  },
  {
    number: '03.',
    title: 'Longitudinal, Coordinated Care',
    duration: 'Ongoing cadence',
    description:
      'Whether meeting weekly for psychotherapy or monthly for medication follow-up, care evolves steadily alongside your progress and life transitions.',
  },
];

export const OFFICE_HOURS: OfficeHourRow[] = [
  { days: 'Monday – Wednesday', hours: '08:30 – 18:00', note: 'In-person & Telehealth' },
  { days: 'Thursday', hours: '09:00 – 17:30', note: 'In-person & Telehealth' },
  { days: 'Friday', hours: '08:30 – 14:00', note: 'Telehealth only' },
  { days: 'Saturday – Sunday', hours: 'Closed', note: 'Messages answered Monday' },
];

export const PRACTICE_FAQS: FaqItem[] = [
  {
    id: 'insurance',
    question: 'Do you accept health insurance or provide superbills?',
    answer:
      'Dr. Lindholm operates as an out-of-network private practice so that session lengths, confidentiality, and treatment decisions remain strictly between doctor and patient. Detailed monthly superbills with standard CPT and diagnostic codes are provided for patients seeking out-of-network PPO reimbursement.',
  },
  {
    id: 'first-visit',
    question: 'What happens during the initial 90-minute consultation?',
    answer:
      'The initial visit is an in-depth medical and personal conversation covering current concerns, past treatments, medical history, sleep, and daily context. Because 90 minutes allows for genuine thoroughness, you leave the first appointment with clear clinical impressions and concrete next steps rather than a rushed prescription.',
  },
  {
    id: 'telehealth',
    question: 'Are telehealth appointments available?',
    answer:
      'Yes. HIPAA-compliant video consultations are available for adults physically located in Massachusetts or New York at the time of the session. Many local patients alternate between in-person visits at our Back Bay office and remote sessions when traveling.',
  },
  {
    id: 'confidentiality',
    question: 'How is patient privacy and confidentiality protected?',
    answer:
      'Private-pay psychiatric care ensures that clinical notes are never routinely shared with third-party insurers. All communications and electronic health records are encrypted and fully compliant with federal HIPAA and Massachusetts medical privacy standards.',
  },
  {
    id: 'emergencies',
    question: 'What if I need urgent or emergency psychiatric support?',
    answer:
      'As an outpatient private practice, Dr. Lindholm does not provide 24-hour emergency or crisis stabilization services. If you or someone you know is experiencing an immediate mental health crisis, please call or text 988 (Suicide & Crisis Lifeline), call 911, or go to the nearest emergency department.',
  },
];
