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
  doctorName: 'Debalina Routh',
  shortTitle: 'Consultant Psychiatrist (MBBS, MD)',
  specialtyLine: 'Adult & Integrative Psychiatry · West Bengal, India',
  addressLine1: 'Salt Lake · Park Street · Ballygunge',
  addressLine2: 'Kolkata, West Bengal, India',
  phone: '+91 98450 44210',
  whatsappDisplay: '+91 98450 44210',
  whatsappUrl:
    'https://wa.me/919845044210?text=Hello%20Debalina%20Routh%27s%20clinic%2C%20I%20would%20like%20to%20inquire%20about%20booking%20an%20appointment.',
  email: 'appointments@debalinarouth.in',
};

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'salt-lake',
    name: 'Salt Lake Clinic',
    shortName: 'Salt Lake',
    neighborhood: 'Sector I · Bidhannagar, Kolkata',
    addressLine1: 'BF-42, Sector I, Bidhannagar, Suite 2B',
    addressLine2: 'Salt Lake, Kolkata, West Bengal 700064',
    phone: '+91 33 4012 8410',
    transitNote:
      '5 min from Salt Lake Sector V / Karunamoyee Metro · Dedicated visitor parking.',
    openDays: [1, 3],
    openDaysLabel: 'Monday & Wednesday',
    openingHoursLabel: '09:00 – 18:00',
    scheduleSummary: 'Mon & Wed · 09:00 – 18:00',
    timeSlots: [
      { id: 'sl-early', label: 'Morning', range: '09:00 – 10:30' },
      { id: 'sl-late-morning', label: 'Late Morning', range: '11:00 – 12:30' },
      { id: 'sl-afternoon', label: 'Afternoon', range: '14:00 – 15:30' },
      { id: 'sl-late-afternoon', label: 'Late Afternoon', range: '16:00 – 17:30' },
    ],
    coordinates: { lat: 22.5867, lng: 88.4171 },
    fallbackPos: { xPct: 72, yPct: 30 },
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sector+I+Salt+Lake+Kolkata+West+Bengal+700064',
  },
  {
    id: 'park-street',
    name: 'Park Street Clinic',
    shortName: 'Park Street',
    neighborhood: 'Central Kolkata · West Bengal',
    addressLine1: 'No. 48, Park Street, 2nd Floor',
    addressLine2: 'Park Street, Kolkata, West Bengal 700016',
    phone: '+91 33 4012 8422',
    transitNote:
      '4 min walk from Park Street Metro Station · Elevator-access clinical floor.',
    openDays: [2, 4],
    openDaysLabel: 'Tuesday & Thursday',
    openingHoursLabel: '10:00 – 19:00',
    scheduleSummary: 'Tue & Thu · 10:00 – 19:00',
    timeSlots: [
      { id: 'ps-morning', label: 'Morning', range: '10:00 – 11:30' },
      { id: 'ps-midday', label: 'Midday', range: '12:00 – 13:30' },
      { id: 'ps-afternoon', label: 'Afternoon', range: '15:00 – 16:30' },
      { id: 'ps-evening', label: 'Evening', range: '17:00 – 18:30' },
    ],
    coordinates: { lat: 22.5535, lng: 88.3526 },
    fallbackPos: { xPct: 48, yPct: 52 },
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Park+Street+Kolkata+West+Bengal+700016',
  },
  {
    id: 'ballygunge',
    name: 'Ballygunge Clinic',
    shortName: 'Ballygunge',
    neighborhood: 'South Kolkata · West Bengal',
    addressLine1: 'No. 19, Ballygunge Place, Suite 2A',
    addressLine2: 'Ballygunge, Kolkata, West Bengal 700019',
    phone: '+91 33 4012 8435',
    transitNote:
      'Near Ballygunge Phari · Calm tree-lined street with private patient parking.',
    openDays: [5, 6],
    openDaysLabel: 'Friday & Saturday',
    openingHoursLabel: '09:30 – 15:00',
    scheduleSummary: 'Fri & Sat · 09:30 – 15:00',
    timeSlots: [
      { id: 'bg-morning', label: 'Morning', range: '09:30 – 11:00' },
      { id: 'bg-late-morning', label: 'Late Morning', range: '11:30 – 13:00' },
      { id: 'bg-early-afternoon', label: 'Early Afternoon', range: '13:30 – 15:00' },
    ],
    coordinates: { lat: 22.528, lng: 88.3658 },
    fallbackPos: { xPct: 56, yPct: 74 },
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ballygunge+Place+Kolkata+West+Bengal+700019',
  },
];

export const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 'review-1',
    quote:
      'After years of rushed ten-minute hospital visits elsewhere, my first consultation with Debalina Routh was the first time a clinician listened to the complete picture. Within three months of therapy and thoughtful medication adjustments, my panic attacks stopped disrupting my work.',
    author: 'Ananya R.',
    context: 'Principal Architect, Salt Lake',
    careFocus: 'Anxiety & Medication Stewardship',
    duration: '14 months of care',
  },
  {
    id: 'review-2',
    quote:
      'I arrived exhausted from chronic insomnia and work burnout, unsure whether medication was even appropriate. Debalina Routh explained every option calmly, pairing practical CBT strategies with minimal, carefully monitored support. My sleep and clarity are completely restored.',
    author: 'Vikram N.',
    context: 'Engineering Lead, New Town',
    careFocus: 'Burnout & Mood Care',
    duration: '11 months of care',
  },
  {
    id: 'review-3',
    quote:
      'Navigating postpartum anxiety felt isolating until I consulted Debalina Routh. She coordinated seamlessly with my gynaecologist, answered every family concern with warmth and clinical evidence, and gave me real steadiness through my first year of motherhood.',
    author: 'Priya S.',
    context: 'Corporate Counsel, Park Street',
    careFocus: 'Perinatal Psychiatry',
    duration: '9 months of care',
  },
  {
    id: 'review-4',
    quote:
      'Her diagnostic thoroughness around adult ADHD gave me clarity I had missed for two decades. Working with the same psychiatrist for both psychotherapy and medical follow-ups has made care feel private, cohesive, and deeply respectful.',
    author: 'Karthik M.',
    context: 'Product Designer, Ballygunge',
    careFocus: 'Adult ADHD & Psychotherapy',
    duration: '18 months of care',
  },
  {
    id: 'review-5',
    quote:
      'What stood out most was her patience and transparency. Gradually tapering an older prescription I no longer needed felt safe and structured, and my mood and energy have stayed steady ever since.',
    author: 'Sneha D.',
    context: 'University Lecturer, Alipore',
    careFocus: 'Second Opinion & Deprescribing',
    duration: '10 months of care',
  },
];

export const CLINICAL_HIGHLIGHTS = [
  {
    figure: '14 Years',
    label: 'Clinical experience',
    subtext: 'Academic training & private practice',
  },
  {
    figure: '3 Clinics',
    label: 'West Bengal locations',
    subtext: 'Salt Lake, Park Street & Ballygunge',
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
    value: 'Calcutta Medical College & Hospital',
    detail: 'Bachelor of Medicine & Bachelor of Surgery (MBBS)',
  },
  {
    label: 'Postgraduate MD',
    value: 'Institute of Psychiatry, Kolkata',
    detail: 'MD in Psychiatry · Specialist Training in Adult & Integrative Psychiatry',
  },
  {
    label: 'Fellowship',
    value: 'Psychotherapy & Women’s Mental Health',
    detail: "Post-Doctoral Training in Evidence-Based Psychotherapy & Perinatal Care",
  },
  {
    label: 'Medical Registration',
    value: 'West Bengal Medical Council (WBMC) & NMC',
    detail: 'Registered Specialist in Psychiatry · Fellow, Indian Psychiatric Society (IPS)',
  },
  {
    label: 'Practice Scope',
    value: 'West Bengal Clinics & Pan-India Telepsychiatry',
    detail: 'In-person care across 3 West Bengal suites · Online consultations across India',
  },
  {
    label: 'Languages',
    value: 'English, Bengali & Hindi',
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
