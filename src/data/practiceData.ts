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

export interface PatientTestimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  careFocus: string;
  duration: string;
}

export interface ClinicTimeSlot {
  id: string;
  label: string;
  range: string;
}

export interface ClinicLocation {
  id: string;
  name: string;
  shortName: string;
  neighborhood: string;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  transitNote: string;
  /** JS weekday numbers: 0 = Sun, 1 = Mon, ..., 6 = Sat */
  openDays: number[];
  openDaysLabel: string;
  openingHoursLabel: string;
  scheduleSummary: string;
  timeSlots: ClinicTimeSlot[];
  coordinates: {
    lat: number;
    lng: number;
  };
  /** Percentage coordinates for crisp vector fallback map */
  fallbackPos: {
    xPct: number;
    yPct: number;
  };
  googleMapsDirectionsUrl: string;
}

export const PRACTICE_IMAGES = {
  doctorPortrait: '/src/assets/images/indian_doctor_portrait_1796394630819.jpg',
  consultationRoom: '/src/assets/images/clinic_sanctuary_interior_1796382637081.jpg',
  waitingLounge: '/src/assets/images/calm_waiting_lounge_1796382638180.jpg',
} as const;

export const NAV_SECTIONS = [
  { id: 'profile', label: 'Profile' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'locations', label: 'Locations' },
  { id: 'contact', label: 'Appointment' },
] as const;

export const PRACTICE_INFO = {
  doctorName: 'Dr. Meera Deshmukh, MD',
  shortTitle: 'Consultant Psychiatrist (MBBS, MD — NIMHANS)',
  specialtyLine: 'Adult & Integrative Psychiatry · Bengaluru, India',
  addressLine1: 'Indiranagar · Koramangala · Jayanagar',
  addressLine2: 'Bengaluru, Karnataka, India',
  phone: '+91 98450 44210',
  whatsappDisplay: '+91 98450 44210',
  whatsappUrl:
    'https://wa.me/919845044210?text=Hello%20Dr.%20Meera%20Deshmukh%27s%20clinic%2C%20I%20would%20like%20to%20inquire%20about%20booking%20an%20appointment.',
  email: 'appointments@drmeeradeshmukh.in',
};

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'indiranagar',
    name: 'Indiranagar Clinic',
    shortName: 'Indiranagar',
    neighborhood: '100 Feet Road · Bengaluru',
    addressLine1: 'No. 418, 100 Feet Road, HAL 2nd Stage, Suite 3B',
    addressLine2: 'Indiranagar, Bengaluru, Karnataka 560038',
    phone: '+91 80 4123 8410',
    transitNote:
      '5 min walk from Indiranagar Metro Station (Purple Line) · Dedicated basement visitor parking.',
    openDays: [1, 3],
    openDaysLabel: 'Monday & Wednesday',
    openingHoursLabel: '09:00 – 18:00',
    scheduleSummary: 'Mon & Wed · 09:00 – 18:00',
    timeSlots: [
      { id: 'ind-early', label: 'Morning', range: '09:00 – 10:30' },
      { id: 'ind-late-morning', label: 'Late Morning', range: '11:00 – 12:30' },
      { id: 'ind-afternoon', label: 'Afternoon', range: '14:00 – 15:30' },
      { id: 'ind-late-afternoon', label: 'Late Afternoon', range: '16:00 – 17:30' },
    ],
    coordinates: { lat: 12.9784, lng: 77.6408 },
    fallbackPos: { xPct: 72, yPct: 30 },
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=100+Feet+Road+Indiranagar+Bengaluru+560038',
  },
  {
    id: 'koramangala',
    name: 'Koramangala Clinic',
    shortName: 'Koramangala',
    neighborhood: '4th Block · Bengaluru',
    addressLine1: 'No. 72, 80 Feet Road, 4th Block, 2nd Floor',
    addressLine2: 'Koramangala, Bengaluru, Karnataka 560034',
    phone: '+91 80 4123 8422',
    transitNote:
      'Near Sony World Junction · Quiet elevator-access clinical floor with on-site valet parking.',
    openDays: [2, 4],
    openDaysLabel: 'Tuesday & Thursday',
    openingHoursLabel: '10:00 – 19:00',
    scheduleSummary: 'Tue & Thu · 10:00 – 19:00',
    timeSlots: [
      { id: 'kor-morning', label: 'Morning', range: '10:00 – 11:30' },
      { id: 'kor-midday', label: 'Midday', range: '12:00 – 13:30' },
      { id: 'kor-afternoon', label: 'Afternoon', range: '15:00 – 16:30' },
      { id: 'kor-evening', label: 'Evening', range: '17:00 – 18:30' },
    ],
    coordinates: { lat: 12.9352, lng: 77.6245 },
    fallbackPos: { xPct: 62, yPct: 66 },
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=80+Feet+Road+4th+Block+Koramangala+Bengaluru+560034',
  },
  {
    id: 'jayanagar',
    name: 'Jayanagar Clinic',
    shortName: 'Jayanagar',
    neighborhood: '4th Block · South Bengaluru',
    addressLine1: 'No. 214, 11th Main Road, 4th Block, Suite 2A',
    addressLine2: 'Jayanagar, Bengaluru, Karnataka 560011',
    phone: '+91 80 4123 8435',
    transitNote:
      '6 min from Jayanagar Metro Station (Green Line) · Calm tree-lined street with private patient parking.',
    openDays: [5, 6],
    openDaysLabel: 'Friday & Saturday',
    openingHoursLabel: '09:30 – 15:00',
    scheduleSummary: 'Fri & Sat · 09:30 – 15:00',
    timeSlots: [
      { id: 'jay-morning', label: 'Morning', range: '09:30 – 11:00' },
      { id: 'jay-late-morning', label: 'Late Morning', range: '11:30 – 13:00' },
      { id: 'jay-early-afternoon', label: 'Early Afternoon', range: '13:30 – 15:00' },
    ],
    coordinates: { lat: 12.9279, lng: 77.5838 },
    fallbackPos: { xPct: 28, yPct: 72 },
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=11th+Main+Road+4th+Block+Jayanagar+Bengaluru+560011',
  },
];

export const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 'review-1',
    quote:
      'After years of rushed ten-minute hospital visits elsewhere, my first consultation with Dr. Deshmukh was the first time a doctor listened to the complete picture. Within three months of therapy and thoughtful medication adjustments, my panic attacks stopped disrupting my work.',
    author: 'Ananya R.',
    context: 'Principal Architect, Indiranagar',
    careFocus: 'Anxiety & Medication Stewardship',
    duration: '14 months of care',
  },
  {
    id: 'review-2',
    quote:
      'I arrived exhausted from chronic insomnia and work burnout, unsure whether medication was even appropriate. Dr. Deshmukh explained every option calmly, pairing practical CBT strategies with minimal, carefully monitored support. My sleep and clarity are completely restored.',
    author: 'Vikram N.',
    context: 'Engineering Lead, Whitefield',
    careFocus: 'Burnout & Mood Care',
    duration: '11 months of care',
  },
  {
    id: 'review-3',
    quote:
      'Navigating postpartum anxiety felt isolating until I consulted Dr. Deshmukh. She coordinated seamlessly with my gynaecologist, answered every family concern with warmth and clinical evidence, and gave me real steadiness through my first year of motherhood.',
    author: 'Priya S.',
    context: 'Corporate Counsel, Koramangala',
    careFocus: 'Perinatal Psychiatry',
    duration: '9 months of care',
  },
  {
    id: 'review-4',
    quote:
      'Her diagnostic thoroughness around adult ADHD gave me clarity I had missed for two decades. Working with the same psychiatrist for both psychotherapy and medical follow-ups has made care feel private, cohesive, and deeply respectful.',
    author: 'Karthik M.',
    context: 'Product Designer, Jayanagar',
    careFocus: 'Adult ADHD & Psychotherapy',
    duration: '18 months of care',
  },
  {
    id: 'review-5',
    quote:
      'What stood out most was her patience and transparency. Gradually tapering an older prescription I no longer needed felt safe and structured, and my mood and energy have stayed steady ever since.',
    author: 'Sneha D.',
    context: 'University Lecturer, Sadashivanagar',
    careFocus: 'Second Opinion & Deprescribing',
    duration: '10 months of care',
  },
];

export const CLINICAL_HIGHLIGHTS = [
  {
    figure: '14 Years',
    label: 'Clinical experience',
    subtext: 'NIMHANS training & private practice',
  },
  {
    figure: '3 Clinics',
    label: 'Bengaluru locations',
    subtext: 'Indiranagar, Koramangala & Jayanagar',
  },
  {
    figure: '60–90 Min',
    label: 'Initial evaluation',
    subtext: 'Unhurried diagnostic & history assessment',
  },
  {
    figure: 'NMC Registered',
    label: 'MD Psychiatry',
    subtext: 'In-person & telepsychiatry across India',
  },
] as const;

export const CREDENTIALS_LEDGER: CredentialRow[] = [
  {
    label: 'Medical Degree',
    value: 'Bangalore Medical College & Research Institute (BMCRI)',
    detail: 'Bachelor of Medicine & Bachelor of Surgery (MBBS)',
  },
  {
    label: 'Postgraduate MD',
    value: 'NIMHANS, Bengaluru',
    detail: 'MD in Psychiatry · National Institute of Mental Health and Neurosciences',
  },
  {
    label: 'Fellowship',
    value: 'NIMHANS Centre for Well-Being',
    detail: "Post-Doctoral Fellowship in Psychotherapy & Women's Mental Health",
  },
  {
    label: 'Medical Registration',
    value: 'Karnataka Medical Council (KMC) & NMC',
    detail: 'Registered Specialist in Psychiatry · Fellow, Indian Psychiatric Society (IPS)',
  },
  {
    label: 'Practice Scope',
    value: 'Bengaluru Clinics & Pan-India Telepsychiatry',
    detail: 'In-person care across 3 Bengaluru suites · Online consultations across India',
  },
  {
    label: 'Languages',
    value: 'English, Hindi & Kannada',
    detail: 'Diagnostic evaluations and ongoing psychotherapy',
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
    duration: '60–90 min',
    modality: 'In-person or Telepsychiatry',
    summary:
      'An unhurried, thorough diagnostic assessment reviewing personal history, medical context, sleep, stress patterns, and prior treatment response to establish clinical clarity.',
    details: [
      'Full psychiatric, developmental, and medical history review',
      'Collaborative diagnostic formulation and differential review',
      'Clear treatment recommendations covering therapy, lifestyle, and medication options',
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
    modality: 'In-person or Telepsychiatry',
    summary:
      'Conservative, evidence-based prescribing tailored to your physiology and daily demands—prioritizing minimal effective dosing, side-effect stewardship, and thoughtful tapering when appropriate.',
    details: [
      'Targeted pharmacotherapy for anxiety, depression, bipolar spectrum, and OCD',
      'Regular symptom tracking and medical coordination',
      'Safe tapering protocols and second-opinion medication reviews',
    ],
  },
  {
    id: 'psychotherapy',
    number: '03.',
    title: 'Individual Psychotherapy',
    category: 'therapy',
    categoryLabel: 'Psychotherapy',
    duration: '50 min sessions',
    modality: 'In-person or Telepsychiatry',
    summary:
      'Integrating psychodynamic insight with structured cognitive-behavioral strategies to address persistent relational patterns, emotional overwhelm, perfectionism, and grief.',
    details: [
      'Psychodynamic psychotherapy for enduring self-understanding',
      'Cognitive Behavioral Therapy (CBT) & Acceptance and Commitment Therapy (ACT)',
      'Seamless integration with medication management under one psychiatrist',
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
    modality: 'In-person or Telepsychiatry',
    summary:
      'Structured clinical care for generalized anxiety, panic disorder, social anxiety, major depression, and persistent mood difficulties.',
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
    duration: '75 min assessment',
    modality: 'In-person preferred',
    summary:
      'Careful differential evaluation distinguishing attention-deficit disorders from anxiety, burnout, or sleep disruption, followed by practical medical and executive care.',
    details: [
      'Structured diagnostic interview and developmental history review',
      'Individualized stimulant and non-stimulant pharmacotherapy',
      'Practical executive-functioning and workplace rhythm strategies',
    ],
  },
  {
    id: 'womens-reproductive',
    number: '06.',
    title: "Perinatal & Women's Mental Health",
    category: 'specialized',
    categoryLabel: 'Specialized Care',
    duration: '50–60 min',
    modality: 'In-person or Telepsychiatry',
    summary:
      'Specialized reproductive psychiatry supporting emotional wellbeing across preconception planning, pregnancy, postpartum recovery, and perimenopause.',
    details: [
      'Evidence-based medication safety counseling during pregnancy and lactation',
      'Postpartum anxiety, depression, and identity transition therapy',
      'Direct collaboration with OB/GYN care teams',
    ],
  },
];
